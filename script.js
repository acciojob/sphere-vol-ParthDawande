function volume_sphere() {
    //Write your code here
	  const radius = document.getElementById("radius").value;

    // Convert to number
    const r = parseFloat(radius);

    // Validate input: must be non-negative and numeric
    if (isNaN(r) || r < 0) {
        document.getElementById("volume").value = 'NaN';
        return;
    }

    // Calculate volume: (4/3) * π * r^3
    const volume = (4 / 3) * Math.PI * Math.pow(r, 3);

    // Display result rounded to 4 decimal places
    document.getElementById("volume").value = volume.toFixed(4);
} 

window.onload = document.getElementById('MyForm').onsubmit = volume_sphere;
