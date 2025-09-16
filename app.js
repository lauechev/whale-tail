
const thumbs = document.getElementById('thumbs');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

thumbs.addEventListener('click', (e) => {
  if (e.target.tagName !== 'IMG') return;
  const img = new Image();
  img.onload = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let scale = Math.min(canvas.width / img.width, canvas.height / img.height);
    let x = (canvas.width / 2) - (img.width / 2) * scale;
    let y = (canvas.height / 2) - (img.height / 2) * scale;
    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);

    let imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
      let [r, g, b] = [data[i], data[i + 1], data[i + 2]];
      // Detect "black" regions (tail)
      if (r < 60 && g < 60 && b < 60) {
        // Stylize as "map"
        data[i] = 25; data[i + 1] = 25; data[i + 2] = 25;

        data[i + 3] = 255; // Opaque
      } else {
        // Everything else: transparent
        data[i + 3] = 0;
      }
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height); // clear canvas before drawing result
    ctx.putImageData(imageData, 0, 0);
  };
  img.src = e.target.src;
});