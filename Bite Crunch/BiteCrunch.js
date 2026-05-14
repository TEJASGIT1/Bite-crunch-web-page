      // SEARCH BOX

      const searchIcon = document.getElementById("searchIcon");

      const searchBox = document.getElementById("searchBox");

      searchIcon.onclick = () => {
        searchBox.classList.toggle("active");
      };

      // ADD TO CART

      let cartCount = 0;

      const cartButtons = document.querySelectorAll(".addCart");

      const cartCounter = document.getElementById("cartCount");

      cartButtons.forEach((button) => {
        button.addEventListener("click", () => {
          cartCount++;

          cartCounter.innerText = cartCount;

          alert("Product Added To Cart");
        });
      });

      // REVIEW SECTION

      function addReview() {
        let name = document.getElementById("reviewName").value;

        let message = document.getElementById("reviewMessage").value;

        if (name === "" || message === "") {
          alert("Please fill all fields");

          return;
        }

        let reviewContainer = document.getElementById("reviewContainer");

        let reviewCard = document.createElement("div");

        reviewCard.classList.add("review-card");

        reviewCard.innerHTML = `

        <div class="stars">

          <i class="bx bxs-star"></i>
          <i class="bx bxs-star"></i>
          <i class="bx bxs-star"></i>
          <i class="bx bxs-star"></i>
          <i class="bx bxs-star-half"></i>

        </div>

        <p>
          ${message}
        </p>

        <h4>
          ${name}
        </h4>

      `;

        reviewContainer.prepend(reviewCard);

        document.getElementById("reviewName").value = "";

        document.getElementById("reviewMessage").value = "";
      }

      // CONTACT FORM

      const contactForm = document.getElementById("contactForm");

      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        alert("Message Sent Successfully");

        contactForm.reset();
      });