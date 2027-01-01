;; Regression for bypassing bb under --classpath / -cp when nbb.edn declares :deps,
;; and failing closed cleanly when bb is absent without --classpath.
;;   node cli.js test-scripts/classpath_deps_no_bb_test.cljs
;; exit 0 and "OK 8/8" = passing; exit 1 names each case that failed.
(ns classpath-deps-no-bb-test)

(def fs (js/require "fs"))
(def path (js/require "path"))
(def os (js/require "os"))
(def cp (js/require "child_process"))
(def crypto (js/require "crypto"))

(def cli (.resolve path "cli.js")) ;; run from the repository root
(def node-bin-dir (.dirname path (.-execPath js/process)))

(def tmp (.mkdtempSync fs (.join path (.tmpdir os) "nbb-deps-nobb-")))
(defn- write! [rel content]
  (let [f (.join path tmp rel)]
    (.mkdirSync fs (.dirname path f) #js {:recursive true})
    (.writeFileSync fs f content)))

(def deps-edn-map '{example/missing {:mvn/version "0.0.1"}})
(def nbb-edn-str (str "{:paths [\"src\"]\n :deps " deps-edn-map "}\n"))
(def deps-hash (.. (.createHash crypto "sha1") (update (str deps-edn-map) "binary") (digest "hex")))

(write! "proj/nbb.edn" nbb-edn-str)
(write! "proj/src/proj/core.cljk" "(ns proj.core)\n(def v :ok-from-classpath)\n")
(write! "extra/extra/core.cljk" "(ns extra.core)\n(def v :ok-from-extra)\n")
(write! "proj-cached/nbb.edn" nbb-edn-str)
(write! "proj-cached/src/proj_cached/core.cljk" "(ns proj-cached.core)\n(def v :ok-cached)\n")
(write! (str "cache-pre/" deps-hash "/nbb-deps/cached/core.cljk")
        "(ns cached.core)\n(def v :ok-from-cache)\n")

(defn- run [cwd extra-env & args]
  ;; Restricted PATH containing only Node's directory so bb is explicitly absent.
  (let [base-env #js {"PATH" node-bin-dir "HOME" tmp}
        env (js/Object.assign #js {} base-env (clj->js (or extra-env {})))
        r (.spawnSync cp (.-execPath js/process) (clj->js (cons cli args))
                      #js {:cwd cwd :encoding "utf8" :env env})]
    {:exit (.-status r) :out (str (.-stdout r)) :err (str (.-stderr r))}))

(def proj (.join path tmp "proj"))
(def proj-cached (.join path tmp "proj-cached"))
(def extra (.join path tmp "extra"))
(def cache-skip (.join path tmp "cache-skip"))
(def cache-pre (.join path tmp "cache-pre"))

(def r-long (run proj {} "--classpath" extra "-e" "(require 'extra.core) (prn extra.core/v)"))
(def r-short (run proj {} "-cp" extra "-e" "(require 'extra.core) (prn extra.core/v)"))
(def r-cache-env (run proj {"KBB_CACHE_DIR" cache-skip} "--classpath" extra "-e" "(require 'proj.core) (prn proj.core/v)"))
(def r-no-cp (run proj {} "-e" "(require 'proj.core) (prn proj.core/v)"))
(def r-blank-cp (run proj {} "--classpath" "   " "-e" "(require 'proj.core) (prn proj.core/v)"))
(def r-cached (run proj-cached {"KBB_CACHE_DIR" cache-pre} "-e" "(require 'cached.core) (prn cached.core/v)"))
(def r-empty-flag (run proj {} "--classpath" "" "-e" "(require 'proj.core) (prn proj.core/v)"))

(def results
  [["bb is absent from test PATH"
    (not (.existsSync fs (.join path node-bin-dir "bb")))]
   ["--classpath bypasses bb when nbb.edn has :deps"
    (and (= 0 (:exit r-long))
         (= ":ok-from-extra" (.trim (:out r-long)))
         (not (.existsSync fs (.join path proj ".nbb"))))]
   ["-cp bypasses bb when nbb.edn has :deps"
    (and (= 0 (:exit r-short))
         (= ":ok-from-extra" (.trim (:out r-short)))
         (not (.existsSync fs (.join path proj ".nbb"))))]
   ["--classpath with KBB_CACHE_DIR does not create cache or invoke bb"
    (and (= 0 (:exit r-cache-env))
         (= ":ok-from-classpath" (.trim (:out r-cache-env)))
         (not (.existsSync fs cache-skip)))]
   ["missing bb without --classpath fails closed cleanly without leaving cache dir"
    (and (not= 0 (:exit r-no-cp))
         (boolean (re-find #"cannot resolve nbb\.edn :deps without 'bb' on PATH" (:err r-no-cp)))
         (boolean (re-find #"--classpath" (:err r-no-cp)))
         (not (.existsSync fs (.join path proj ".nbb"))))]
   ["whitespace-only --classpath fails closed when bb is absent"
    (and (not= 0 (:exit r-blank-cp))
         (boolean (re-find #"cannot resolve nbb\.edn :deps without 'bb' on PATH" (:err r-blank-cp))))]
   ["empty --classpath fails closed when bb is absent"
    (and (not= 0 (:exit r-empty-flag))
         (boolean (re-find #"cannot resolve nbb\.edn :deps without 'bb' on PATH" (:err r-empty-flag))))]
   ["pre-populated deps cache works without --classpath and without bb"
    (and (= 0 (:exit r-cached))
         (= ":ok-from-cache" (.trim (:out r-cached))))]])

(doseq [[label ok] results :when (not (true? ok))]
  (println "FAIL" label))
(when-not (every? (comp true? second) results)
  (prn {:long r-long :short r-short :cache-env r-cache-env
        :no-cp r-no-cp :blank-cp r-blank-cp :empty-flag r-empty-flag :cached r-cached}))

(.rmSync fs tmp #js {:recursive true :force true})

(let [n (count (filter (comp true? second) results))]
  (println (str (if (= n (count results)) "OK " "FAILED ") n "/" (count results)))
  (when (< n (count results)) (js/process.exit 1)))
