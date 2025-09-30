function addProduct(event) {
      event.preventDefault();

      const form = document.getElementById("productForm");
      const formData = new FormData(form);

      fetch("http://localhost:8080/api/products/upload", {
        method: "POST",
        body: formData
      })
      .then(res => {
        if (!res.ok) throw new Error("Failed to add product");
        return res.text();
      })
      .then(message => {
        document.getElementById("message").innerText = message || "Product added successfully!";
        form.reset();
      })
      .catch(err => {
        document.getElementById("message").innerText = "Error: " + err.message;
      });
    }
    function loadProducts() {
    	  fetch("http://localhost:8080/api/products")
    	    .then(res => res.json())
    	    .then(products => {
    	      const tableBody = document.getElementById("productTableBody");
    	      tableBody.innerHTML = "";

    	      products.forEach(product => {
    	        const row = `
    	          <tr>
    	            <td>${product.id}</td>
    	            <td><img src="http://localhost:8080/api/products/image/${product.id}" width="50" height="50" style="object-fit: cover;"></td>
    	            <td>${product.name}</td>
    	            <td>${product.description}</td>
    	            <td>₹${product.price}</td>
    	            <td>${product.quantity}</td>
    	            <td>
    	              <button onclick="editProduct(${product.id})">Edit</button>
    	              <button onclick="deleteProduct(${product.id})" style="color:red">Delete</button>
    	            </td>
    	          </tr>`;
    	        tableBody.innerHTML += row;
    	      });
    	    });
    	}


    	// Also call this after new product added
    	function addProduct(event) {
    	  event.preventDefault();

    	  const form = document.getElementById("productForm");
    	  const formData = new FormData(form);

    	  fetch("http://localhost:8080/api/products/upload", {
    	    method: "POST",
    	    body: formData
    	  })
    	  .then(res => {
    	    if (!res.ok) throw new Error("Failed to add product");
    	    return res.text();
    	  })
    	  .then(message => {
    	    document.getElementById("message").innerText = message || "Product added successfully!";
    	    form.reset();
    	    loadProducts(); // ⬅ reload table
    	  })
    	  .catch(err => {
    	    document.getElementById("message").innerText = "Error: " + err.message;
    	  });
    	}

    	// Load on page load
    	loadProducts();
    	
    	function deleteProduct(productId) {
    		  if (confirm("Are you sure you want to delete this product?")) {
    		    fetch(`http://localhost:8080/api/products/${productId}`, {
    		      method: "DELETE"
    		    })
    		    .then(() => {
    		      alert("Product deleted!");
    		      loadProducts();
    		    })
    		    .catch(err => alert("Error deleting product: " + err.message));
    		  }
    		}

    		function editProduct(productId) {
    		  // Load product data and pre-fill the form
    		  fetch(`http://localhost:8080/api/products/${productId}`)
    		    .then(res => res.json())
    		    .then(product => {
    		      document.getElementById("name").value = product.name;
    		      document.getElementById("description").value = product.description;
    		      document.getElementById("price").value = product.price;
    		      document.getElementById("quantity").value = product.quantity;

    		      // Remove required from image field for edit
    		      document.getElementById("image").required = false;

    		      // Change form submit to update
    		      const form = document.getElementById("productForm");
    		      form.onsubmit = function(event) {
    		        event.preventDefault();
    		        const updatedForm = new FormData(form);
    		        fetch(`http://localhost:8080/api/products/update/${productId}`, {
    		          method: "PUT",
    		          body: updatedForm
    		        })
    		        .then(res => res.text())
    		        .then(msg => {
    		          alert("Product updated!");
    		          form.reset();
    		          form.onsubmit = addProduct; // reset to original submit
    		          document.getElementById("image").required = true;
    		          loadProducts();
    		        })
    		        .catch(err => alert("Error updating product: " + err.message));
    		      };
    		    });
    		}


    function logout() {
      sessionStorage.removeItem("userId");
      sessionStorage.removeItem("username");
      sessionStorage.removeItem("role");
      window.location.href = "login.html";
    }
