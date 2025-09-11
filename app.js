document.getElementById("generateBtn").addEventListener("click", function() {
  const shapeType = document.querySelector('input[name="shape"]:checked').value;
  const count = +document.getElementById("shapeCount").value; 
  const container = document.getElementById("shapesContainer");

  if (count > 0) {   
    for (let i = 0; i < count; i++) {
      const shape = document.createElement("div");
      shape.classList.add("shape", shapeType);
      container.appendChild(shape);
    }
  } else {
    alert("Please enter a valid number!");
  }
});