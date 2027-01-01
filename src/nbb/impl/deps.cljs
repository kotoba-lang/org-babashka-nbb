(ns nbb.impl.deps
  (:require
   ["node:child_process" :as cproc]
   ["node:crypto" :as crypto]
   ["node:fs" :as fs]
   ["node:path" :as path]
   [nbb.classpath :as cp]
   [nbb.core :as nbb :refer [opts]]))

(defn hash-deps
  "Given a map of dependencies, generates a unique hash of that map for
  caching purposes."
  [deps]
  (.. (crypto/createHash "sha1") (update (str deps) "binary") (digest "hex")))

(defn- explicit-classpath?
  "True when the caller supplied a non-blank --classpath / -cp override."
  [o]
  (let [cp (:classpath o)]
    (and (string? cp) (pos? (count (.trim cp))))))

(defn- ensure-bb!
  "Fail closed before mutating the cache directory when bb is required but absent."
  [bb]
  (let [probe (cproc/spawnSync bb #js ["--version"] #js {:stdio "ignore"})
        err (.-error probe)
        status (.-status probe)]
    (when (or err (not (zero? status)))
      (throw (js/Error.
              (str "nbb: cannot resolve nbb.edn :deps without '" bb
                   "' on PATH (pass --classpath to use a pre-resolved classpath)."))))))

(defn download-and-extract-deps!
  "Given a map of dependencies and a path, downloads all dependencies to
  '*nbb-path*/_deps/*hash-of-deps-map*/nbb-deps' and returns that full path."
  [deps nbb-path config-dir]
  (let [deps-hash (hash-deps deps)
        deps-path (path/resolve nbb-path deps-hash)
        deps-edn-path (path/resolve deps-path "deps.edn")
        jar-path (path/resolve deps-path "nbb-deps.jar")
        unzipped-path (path/resolve deps-path "nbb-deps")]
    (when-not (fs/existsSync unzipped-path)
      (let [bb (if (= "win32" js/process.platform)
                 "bb"
                 ;; this wasn't necessary, so let's not do it yet
                 #_"bb.exe"
                 "bb")
            extract-script (path/resolve nbb-path "extract.bb")]
        (ensure-bb! bb)
        (fs/mkdirSync deps-path #js {:recursive true})
        (fs/writeFileSync deps-edn-path (str {:deps deps}))
        (*print-err-fn* "Downloading dependencies...")
        (cproc/execFileSync bb
                            #js ["--config" deps-edn-path
                                 "--deps-root" config-dir
                                 "uberjar" jar-path])
        (*print-err-fn* "Extracting dependencies...")
        (fs/writeFileSync extract-script
                          (str "(fs/unzip "
                               (pr-str jar-path)
                               " "
                               (pr-str unzipped-path)
                               ")"))
        (cproc/execFileSync bb #js [extract-script])
        (fs/unlinkSync extract-script)
        (*print-err-fn* "Done.")))
    unzipped-path))

(defn init
  []
  (when-not (explicit-classpath? @opts)
    (when-let [deps (get-in @opts [:config :deps])]
      (let [config-dir (get @opts :config-dir)
            ;; KBB_CACHE_DIR: point the deps cache OUTSIDE the project checkout.
            ;; A cache under the checkout makes the checkout root and every
            ;; dependency cache root claim the same directories (cljk
            ;; ambiguous-source), so the default in-checkout .nbb/.cache cannot
            ;; coexist with cljk-roots that include the project root. Default
            ;; keeps the upstream nbb layout.
            cache-path (or (some-> (aget js/process.env "KBB_CACHE_DIR")
                                   (path/resolve))
                           (path/resolve config-dir ".nbb" ".cache"))]
        (->
         (download-and-extract-deps! deps cache-path config-dir)
         (cp/add-classpath))))))
