// document.getElementById("firmForm").addEventListener("submit", function(e) {
//       e.preventDefault();
      
//       // Example: Collect form data
//       const formData = {
//         firmId: document.getElementById("firmId").value,
//         shopName: document.getElementById("shopName").value,
//         address: document.getElementById("address").value,
//         description: document.getElementById("description").value,
//         regNo: document.getElementById("regNo").value,
//         country: document.getElementById("country").value,
//         state: document.getElementById("state").value,
//         city: document.getElementById("city").value,
//         mobile: document.getElementById("mobile").value,
//         email: document.getElementById("email").value,
//         gstin: document.getElementById("gstin").value
//       };

//       console.log("Form Submitted:", formData);
//       alert("Firm details submitted successfully!");
//     });
   



document.addEventListener('DOMContentLoaded', () => {
  const uploadForm = document.getElementById('uploadForm');

  // Function to handle file input change and display preview
  function handleFileSelect(event) {
    const file = event.target.files[0];
    const previewId = event.target.id + 'Preview';
    const previewDiv = document.getElementById(previewId);

    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        previewDiv.innerHTML = <img src="${e.target.result}" alt="Preview">;
      };
      reader.readAsDataURL(file);
    } else {
      previewDiv.innerHTML = ''; // Clear preview if no file selected
    }
  }

  // Attach event listeners to all file inputs
  document.getElementById('mainLogo').addEventListener('change', handleFileSelect);
  document.getElementById('subLogo').addEventListener('change', handleFileSelect);
  document.getElementById('qrCode').addEventListener('change', handleFileSelect);
  document.getElementById('otherFile').addEventListener('change', handleFileSelect);

  // Handle form submission (e.g., send files to a server)
  uploadForm.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Files would be uploaded here in a real application!');
    // In a real application, you would use FormData and fetch/XMLHttpRequest
    // to send the files to a backend server.
    // Example:
    /*
    const formData = new FormData(uploadForm);
    fetch('/upload-endpoint', {
      method: 'POST',
      body: formData
    })
    .then(response => response.json())
    .then(data => console.log('Upload success:', data))
    .catch(error => console.error('Upload error:', error));
    */
  });
});




{/*
git clone
cd repo
git checkout -b branch-ch-nav
git commit -am "commit message"
git push --set-upstream origin branch-ch-nav
git push
git add file.js 
git commit -m "commit message"
git push
 */}