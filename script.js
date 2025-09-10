function getPxValue(element, property) {
  return parseFloat(getComputedStyle(element).getPropertyValue(property));
}

function updateFluidValues() {
  const vw = window.innerWidth;
  document.getElementById('vw-value').textContent = vw;

  const heading = document.querySelector('.fluid-heading');
  const body = document.querySelector('.fluid-body');
  const aiInput = document.querySelector('.ai-input');

  // Heading font size
  document.getElementById('heading-size').textContent = getPxValue(heading, 'font-size').toFixed(2);
  // Body font size
  document.getElementById('body-size').textContent = getPxValue(body, 'font-size').toFixed(2);
  // Input box height
  document.getElementById('input-height').textContent = aiInput.offsetHeight;
  // Input text size (same as input font size)
  document.getElementById('input-text-size').textContent = getPxValue(aiInput, 'font-size').toFixed(2);
  // Input box padding (top, right, bottom, left)
  const style = getComputedStyle(aiInput);
  const padTop = parseFloat(style.paddingTop);
  const padRight = parseFloat(style.paddingRight);
  const padBottom = parseFloat(style.paddingBottom);
  const padLeft = parseFloat(style.paddingLeft);
  document.getElementById('input-padding').textContent = `${padTop.toFixed(2)} / ${padRight.toFixed(2)} / ${padBottom.toFixed(2)} / ${padLeft.toFixed(2)}`;
}

window.addEventListener('resize', updateFluidValues);
document.addEventListener('DOMContentLoaded', function() {
  updateFluidValues();

  const aiInput = document.querySelector('.ai-input');
  const micBtn = document.querySelector('.ai-btn-mic');
  const sendBtn = document.querySelector('.ai-btn-send');
  const mainHeading = document.querySelector('.main-heading');
  const mainBody = document.querySelector('.main-body');
  const inputWrapper = document.querySelector('.ai-input-wrapper');
  const chatBubbleContainer = document.querySelector('.user-chat-bubble-container');
  const aiResponseContainer = document.querySelector('.ai-chat-response-container');
  const mainContainer = document.querySelector('.main-container');
  const fluidPanel = document.querySelector('.fluid-values-panel');

  function toggleSendMic() {
    if (aiInput.value.trim().length > 0) {
      micBtn.style.display = 'none';
      sendBtn.style.display = 'flex';
    } else {
      micBtn.style.display = 'flex';
      sendBtn.style.display = 'none';
    }
  }

  aiInput.addEventListener('input', toggleSendMic);
  toggleSendMic();

  sendBtn.addEventListener('click', function() {
    const msg = aiInput.value.trim();
    if (!msg) return;
    // Hide heading/body
    mainHeading.classList.add('hide');
    mainBody.classList.add('hide');
    // Hide fluid values panel
    if (fluidPanel) fluidPanel.classList.add('hide');
    // Move input to bottom center
    inputWrapper.classList.add('input-bottom-center');
    // Show chat bubble at top right
    chatBubbleContainer.style.display = 'flex';
    chatBubbleContainer.innerHTML = `<div class="user-chat-bubble">${msg}</div>`;
    // Reset input
    aiInput.value = '';
    aiInput.placeholder = 'Ask something else...';
    // Show AI response below user chat bubble
    aiResponseContainer.style.display = 'flex';
    aiResponseContainer.innerHTML = `<div class="ai-chat-response">
      <span class="ai-response-copilot-label">Copilot</span><span class="ai-response-heading">Overview</span>
      Satya Nadella is the Chairman and CEO of Microsoft. He joined Microsoft in 1992 and has held various leadership roles, including executive vice president of Microsoft's cloud and enterprise group. Nadella became CEO in 2014 and chairman in 2021. He is recognized for leading Microsoft's transition to cloud computing and developing one of the largest cloud infrastructures in the world.<br><br>
      <span class="ai-response-heading">Details</span>
      <span class="ai-response-subheading">Early Life and Education</span>
      Satya Nadella was born on August 19, 1967, in Hyderabad, India. He moved to the United States to pursue higher education, earning a bachelor's degree in electrical engineering from the Manipal Institute of Technology, a master's degree in computer science from the University of Wisconsin–Milwaukee, and an MBA from the University of Chicago Booth School of Business.<br><br>
      <span class="ai-response-subheading">Career at Microsoft</span>
      Nadella joined Microsoft in 1992 and has held various leadership roles within the company. He served as the executive vice president of Microsoft's cloud and enterprise group before becoming the CEO in 2014, succeeding Steve Ballmer. In 2021, he also became the chairman of Microsoft, succeeding John W. Thompson.<br><br>
    </div>`;
    // Toggle send/mic
    toggleSendMic();
  });
});
