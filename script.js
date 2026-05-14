const imageList = [
  "image/anh1.jpg",
  "image/anh2.jpg",
  "image/anh3.jpg",
  "image/anh4.jpg",
  "image/anh5.jpg",
  "image/anh6.jpg",
  "image/anh7.jpg",
  "image/anh8.jpg",
  "image/anh9.jpg",
  "image/anh10.jpg",
  "image/anh11.jpg",
  "image/anh12.jpg",
  "image/anh13.jpg",
  "image/anh14.jpg",
  "image/anh15.jpg",
  "image/anh16.jpg",
  "image/anh17.jpg",
  "image/anh18.jpg",
  "image/anh19.jpg",
  "image/anh20.jpg",
  "image/anh21.jpg",
  "image/anh22.jpg",
  "image/anh23.jpg",
  "image/anh24.jpg",
  "image/anh25.jpg",
  "image/anh26.jpg",
  "image/anh27.jpg",
  "image/anh28.jpg",
  "image/anh29.jpg",
  "image/anh30.jpg",
  "image/anh31.jpg",
  "image/anh32.jpg",
  "image/anh33.jpg",
];

imageList.forEach((src, index) => {
  const img = new Image();
  img.onload = function () {
    createImageMesh(img, index, 0);
  };
  img.src = src;
});
