
// Windows temporarily needs this file, https://github.com/module-federation/vite/issues/68

    import {loadShare} from "@module-federation/runtime";
    const importMap = {
      
        "@angular/common": async () => {
          let pkg = await import("__mf__virtual/__mfe_internal__host_app__prebuild___mf_0_angular_mf_1_common__prebuild__.js");
            return pkg;
        }
      ,
        "@angular/core": async () => {
          let pkg = await import("__mf__virtual/__mfe_internal__host_app__prebuild___mf_0_angular_mf_1_core__prebuild__.js");
            return pkg;
        }
      ,
        "@angular/platform-browser": async () => {
          let pkg = await import("__mf__virtual/__mfe_internal__host_app__prebuild___mf_0_angular_mf_1_platform_mf_2_browser__prebuild__.js");
            return pkg;
        }
      ,
        "@angular/router": async () => {
          let pkg = await import("__mf__virtual/__mfe_internal__host_app__prebuild___mf_0_angular_mf_1_router__prebuild__.js");
            return pkg;
        }
      
    }
      const usedShared = {
      
          "@angular/common": {
            name: "@angular/common",
            version: "21.2.11",
            scope: ["default"],
            loaded: false,
            from: "__mfe_internal__host_app",
            async get () {
              if (false) {
                throw new Error(`[Module Federation] Shared module '${"@angular/common"}' must be provided by host`);
              }
              usedShared["@angular/common"].loaded = true
              const {"@angular/common": pkgDynamicImport} = importMap
              const res = await pkgDynamicImport()
              const exportModule = false && "@angular/common" === "react"
                ? (res?.default ?? res)
                : {...res}
              // All npm packages pre-built by vite will be converted to esm
              Object.defineProperty(exportModule, "__esModule", {
                value: true,
                enumerable: false
              })
              return function () {
                return exportModule
              }
            },
            shareConfig: {
              singleton: true,
              requiredVersion: "21.2.11",
              
            }
          }
        ,
          "@angular/core": {
            name: "@angular/core",
            version: "21.2.11",
            scope: ["default"],
            loaded: false,
            from: "__mfe_internal__host_app",
            async get () {
              if (false) {
                throw new Error(`[Module Federation] Shared module '${"@angular/core"}' must be provided by host`);
              }
              usedShared["@angular/core"].loaded = true
              const {"@angular/core": pkgDynamicImport} = importMap
              const res = await pkgDynamicImport()
              const exportModule = false && "@angular/core" === "react"
                ? (res?.default ?? res)
                : {...res}
              // All npm packages pre-built by vite will be converted to esm
              Object.defineProperty(exportModule, "__esModule", {
                value: true,
                enumerable: false
              })
              return function () {
                return exportModule
              }
            },
            shareConfig: {
              singleton: true,
              requiredVersion: "21.2.11",
              
            }
          }
        ,
          "@angular/platform-browser": {
            name: "@angular/platform-browser",
            version: "21.2.11",
            scope: ["default"],
            loaded: false,
            from: "__mfe_internal__host_app",
            async get () {
              if (false) {
                throw new Error(`[Module Federation] Shared module '${"@angular/platform-browser"}' must be provided by host`);
              }
              usedShared["@angular/platform-browser"].loaded = true
              const {"@angular/platform-browser": pkgDynamicImport} = importMap
              const res = await pkgDynamicImport()
              const exportModule = false && "@angular/platform-browser" === "react"
                ? (res?.default ?? res)
                : {...res}
              // All npm packages pre-built by vite will be converted to esm
              Object.defineProperty(exportModule, "__esModule", {
                value: true,
                enumerable: false
              })
              return function () {
                return exportModule
              }
            },
            shareConfig: {
              singleton: true,
              requiredVersion: "21.2.11",
              
            }
          }
        ,
          "@angular/router": {
            name: "@angular/router",
            version: "21.2.11",
            scope: ["default"],
            loaded: false,
            from: "__mfe_internal__host_app",
            async get () {
              if (false) {
                throw new Error(`[Module Federation] Shared module '${"@angular/router"}' must be provided by host`);
              }
              usedShared["@angular/router"].loaded = true
              const {"@angular/router": pkgDynamicImport} = importMap
              const res = await pkgDynamicImport()
              const exportModule = false && "@angular/router" === "react"
                ? (res?.default ?? res)
                : {...res}
              // All npm packages pre-built by vite will be converted to esm
              Object.defineProperty(exportModule, "__esModule", {
                value: true,
                enumerable: false
              })
              return function () {
                return exportModule
              }
            },
            shareConfig: {
              singleton: true,
              requiredVersion: "21.2.11",
              
            }
          }
        
    }
      const usedRemotes = [
                {
                  entryGlobalName: "remote_app",
                  name: "remote_app",
                  type: "module",
                  entry: "http://localhost:4174/remoteEntry.js",
                  shareScope: "default",
                }
          
      ]
      export {
        usedShared,
        usedRemotes
      }
      