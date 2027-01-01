{{flutter_js}}
{{flutter_build_config}}

window.addEventListener("error", function (event) {
  console.error("LAVORA startup error:", event.error || event.message);
});
window.addEventListener("unhandledrejection", function (event) {
  console.error("LAVORA startup rejection:", event.reason);
});

_flutter.loader.load({
  config: {
    renderer: "canvaskit",
    canvasKitBaseUrl: "canvaskit/",
    verboseBuildSelection: true
  },
  onEntrypointLoaded: async function (engineInitializer) {
    const appRunner = await engineInitializer.initializeEngine();
    await appRunner.runApp();
  }
});
