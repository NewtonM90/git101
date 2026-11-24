<script>
  const slides = document.querySelectorAll('.slide');
  const dotsBox = document.querySelector('.dots');
  let index = 0;
  let timer;

  // create one dot per slide
  slides.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = 'dot';
    dot.onclick = () => { show(i); restart(); };
    dotsBox.appendChild(dot);
  });
  const dots = document.querySelectorAll('.dot');

  function show(i) {
    index = (i + slides.length) % slides.length;   // wraps around
    slides.forEach((s, n) => s.classList.toggle('active', n === index));
    dots.forEach((d, n) => d.classList.toggle('active', n === index));
  }

  function restart() {
    clearInterval(timer);
    timer = setInterval(() => show(index + 1), 4000); // 4 seconds
  }

  document.querySelector('.prev').onclick = () => { show(index - 1); restart(); };
  document.querySelector('.next').onclick = () => { show(index + 1); restart(); };

  show(0);
  restart();
</script>
