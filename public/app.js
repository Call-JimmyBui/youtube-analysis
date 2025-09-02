
const API_BASE_URL = 'http://103.176.25.40:8080';

const form = document.getElementById('analysis-form');
const urlInput = document.getElementById('youtube-url');
const submitBtn = document.getElementById('submit-btn');
const statusBox = document.getElementById('status-box');
const resultsContainer = document.getElementById('results-container');
const screenshotImg = document.getElementById('screenshot-img');
const transcriptOutput = document.getElementById('transcript-output');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  e.stopPropagation();  // 🔥 chặn luôn bubbling, chắc chắn không reload

  const url = urlInput.value.trim();
  if (!url) return;

  submitBtn.disabled = true;
  resultsContainer.classList.add('hidden');
  statusBox.className = 'status processing';
  statusBox.textContent = '⏳ Đang phân tích...';
  statusBox.classList.remove('hidden');

  try {
    const response = await fetch(`${API_BASE_URL}/api/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url })
    });

    if (!response.ok) throw new Error(`Server responded: ${response.status}`);
    const data = await response.json();
    console.log('data', data); // 🔥 Giờ chắc chắn sẽ log ra

    // ✅ Thành công
    statusBox.className = 'status success';
    statusBox.textContent = `✅ Thành công! (ID: ${data.resultId})`;
    submitBtn.disabled = false;

    const result = await fetch(`${API_BASE_URL}/api/result/${data.resultId}`).then(r => r.json());
    displayResults(result);

  } catch (err) {
    console.error(err);
    statusBox.className = 'status error';
    statusBox.textContent = '❌ Lỗi: Không thể phân tích.';
    submitBtn.disabled = false;
  }
});


function displayResults(result) {
  resultsContainer.classList.remove('hidden');
  screenshotImg.src = `${API_BASE_URL}/${result.screenshotPath.replace(/\\/g, '/')}`;
  transcriptOutput.innerHTML = result.transcription?.text || 'Không có bản ghi.';
}
