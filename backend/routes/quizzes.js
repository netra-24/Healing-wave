// Replace your current quiz submission code with:
document.getElementById('stress-quiz')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // 1. Gather answers
    const answers = [];
    document.querySelectorAll('.question input:checked').forEach(input => {
      answers.push({
        question: input.name,
        value: parseInt(input.value)
      });
    });
  
    // 2. Submit to backend
    const result = await submitQuizResults('stress-test', answers);
    
    // 3. Show results
    if (!result.error) {
      displayQuizResults(answers, result);
    } else {
      alert("Error saving results. Please try again.");
    }
  });
  
  // Helper function to display results
  function displayQuizResults(answers, result) {
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `
      <div class="result-card">
        <h3>Your Score: ${result.score}</h3>
        <div class="suggestions">
          ${getSuggestions(result.score)}
        </div>
        <button class="btn retake-btn">Retake Quiz</button>
      </div>
    `;
  }