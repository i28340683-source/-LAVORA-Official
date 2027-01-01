{{flutter_js}}
{{flutter_build_config}}

// Keep startup diagnostics visible in the browser console.
window.addEventListener("error", function (event) {
  console.error("LAVORA startup error:", event.error || event.message);
});
window.addEventListener("unhandledrejection", function (event) {
  console.error("LAVORA startup rejection:", event.reason);
});

// Let the current Flutter engine choose its supported web renderer.
// Forcing CanvasKit here can fail on browsers/devices where WebGL is unavailable.
_flutter.loader.load().catch(function (error) {
  console.error("LAVORA Flutter engine failed to start:", error);
  const message = document.createElement("div");
  message.setAttribute("role", "alert");
  message.style.cssText = "position:fixed;inset:12px;z-index:200001;display:flex;align-items:center;justify-content:center;padding:24px;border:1px solid #C9A64D;border-radius:16px;background:#211506;color:#F7E8BD;font:16px/1.8 system-ui,sans-serif;text-align:center;direction:rtl";
  message.textContent = "تعذر تشغيل واجهة لافورا. أعد تحميل الصفحة. إذا تكررت المشكلة، أرسل رسالة الخطأ من سجل المتصفح للدعم.";
  document.body.appendChild(message);
});
