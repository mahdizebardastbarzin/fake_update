// افکت صدای کلیک مرموز
document.querySelectorAll('.download-link').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmFgU7k9n1unEiBC13yO/eizEIHWq+8+OWT');
    audio.volume = 0.2;
    audio.play();

    // پیام مرموز
    setTimeout(() => {
      alert("You have unlocked myoo.");
    }, 500);
  });
});