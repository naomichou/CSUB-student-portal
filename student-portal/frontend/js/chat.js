// chat.js — IBM watsonx Orchestrate Web Chat embed
// Injects the official wxoLoader widget into every page.

(function () {
  window.wxOConfiguration = {
    orchestrationID: "573b458534c44e12a4c97ee74748fcd2_6f5adb9c-6b77-4763-b65d-1c4bfb164c48",
    hostURL: "https://us-south.watson-orchestrate.cloud.ibm.com",
    rootElementID: "root",
    deploymentPlatform: "ibmcloud",
    crn: "crn:v1:bluemix:public:watsonx-orchestrate:us-south:a/573b458534c44e12a4c97ee74748fcd2:6f5adb9c-6b77-4763-b65d-1c4bfb164c48::",
    chatOptions: {
      agentId: "71fefd74-662e-40c3-8e14-411219a6be67",
      agentEnvironmentId: "00d81c3d-d9fb-4d3c-8b3c-287b6fa8157e",
    }
  };

  setTimeout(function () {
    const script = document.createElement('script');
    script.src = window.wxOConfiguration.hostURL + '/wxochat/wxoLoader.js?embed=true';
    script.addEventListener('load', function () {
      wxoLoader.init();
    });
    document.head.appendChild(script);
  }, 0);
})();
