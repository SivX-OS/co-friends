const arrow = document.querySelector(".scroll-fade-arrow");

document.addEventListener('DOMContentLoaded', () => {
  // Sidebar toggle and close
  const menuBtn = document.getElementById('menuBtn');
  const sidebar = document.getElementById('sidebar');
  const closeBtn = document.getElementById('closeSidebarBtn');
   const searchInput = document.getElementById("searchBar");
   const greetingEl = document.querySelector(".greeting h2");
  // const searchButton = document.querySelector(".search-icon-button");
  const searchButton = document.getElementById("searchIcon");
  const resultsContainer = document.getElementById("searchResults");

  // horizontal arrow behaviour
  const scrollWrapper = document.querySelector(".scroll-container-wrapper");
  const cardRow = document.querySelector(".card-row");
  //const arrow = document.querySelector(".scroll-fade-arrow");
  const arrowright = document.querySelector(".right-arrow");
  const arrowleft = document.querySelector(".left-arrow");


  if (!scrollWrapper || !cardRow || !arrowright) return;

   function showArrow(arrow) {
    arrow.style.opacity = "1";
    arrow.style.pointerEvents = "auto";
  }

  function hideArrow(arrow) {
    arrow.style.opacity = "0";
    arrow.style.pointerEvents = "none";
  }

    // Show arrow when mouse moves near right edge
  scrollWrapper.addEventListener("mousemove", (e) => {
    const bounds = scrollWrapper.getBoundingClientRect();
    const x = e.clientX - bounds.left;
    const percent = x / bounds.width;

    const scrollLeft = cardRow.scrollLeft;
   const maxScroll = cardRow.scrollWidth - cardRow.clientWidth;

   if (percent > 0.85 && scrollLeft < maxScroll - 10) {
    showArrow(arrowright);
   } else {
    hideArrow(arrowright);
   }

   if (percent < 0.10 && scrollLeft > 10) {
    showArrow(arrowleft);
   } else {
    hideArrow(arrowleft);
   }

    /*if (percent > 0.85 && cardRow.scrollLeft + cardRow.clientWidth < cardRow.scrollWidth - 10) {
      showArrow();
    } else {
      hideArrow();
    }
      */
  });



 arrowleft.addEventListener("mouseenter", () => showArrow(arrowleft));
    arrowright.addEventListener("mouseenter", () => showArrow(arrowright));

    arrowleft.addEventListener("mouseleave", () => hideArrow(arrowleft));
   arrowright.addEventListener("mouseleave", () => hideArrow(arrowright));

   arrowleft.addEventListener("click", () => {
   cardRow.scrollBy({ left: -200, behavior: "smooth" });
   });
   arrowright.addEventListener("click", () => {
   cardRow.scrollBy({ left: 200, behavior: "smooth" });
});


  let searchTimeout;

   // Get user from localStorage
    const userData = JSON.parse(localStorage.getItem("registeredUser"));

    if (userData && userData.fullname) {
     const firstName = userData.fullname.split(" ")[0]; // Gets the first part of the full name
     greetingEl.textContent = `Welcome, ${firstName}`;
    }

    console.log(JSON.parse(localStorage.getItem("registeredUser")));


  if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('active');
    });
  }

  if (closeBtn && sidebar) {
    closeBtn.addEventListener('click', () => {
      sidebar.classList.remove('active');
    });
  }

  // Click outside to close sidebar
  document.addEventListener('click', (e) => {
    if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
      sidebar.classList.remove('active');
    }
  });

  // Escape key closes sidebar
  document.addEventListener('keydown', (e) => {
    if (e.key === "Escape") {
      sidebar.classList.remove('active');
    }
  });

  // Messages & notifications
  document.getElementById('messages')?.addEventListener('click', () => {
    alert("Open messages panel.");
  });

  document.getElementById('notifications')?.addEventListener('click', () => {
    alert("Open notifications.");
  });

  // Filters
  const locationSelect = document.getElementById('locationSelect');
  const categorySelect = document.getElementById('categorySelect');
  const subcategorySelect = document.getElementById('subcategorySelect');
  const resetBtn = document.getElementById('resetBtn');
  const results = document.getElementById('results');

  const subcategories = {
    services: ["Handyman", "Tutor", "Delivery"],
    products: ["Clothing", "Food", "Electronics"]
  };

  // Live typing logic
  searchInput.addEventListener("input", function () {
    const query = this.value.trim();
    clearTimeout(searchTimeout);

    if (query !== "") {
      resultsContainer.classList.add("show");
      resultsContainer.innerHTML = `<div class="loading">Searching for "<strong>${query}</strong>"...</div>`;

      searchTimeout = setTimeout(() => {
        const fakeResults = [
          `Result for "${query}" #1`,
          `Another match: "${query}"`,
          `Did you mean "${query} plus"?`,
          `Explore more related to "${query}"`
        ];

        resultsContainer.innerHTML = fakeResults
          .map(result => `<div class="search-result-item">${result}</div>`)
          .join("");
      }, 500);
    } else {
      resultsContainer.classList.remove("show");
      resultsContainer.innerHTML = "";
    }
  });

  // Clicking outside closes results
  document.addEventListener("click", function (e) {
    if (!searchInput.contains(e.target) && !resultsContainer.contains(e.target)) {
      resultsContainer.classList.remove("show");
      resultsContainer.innerHTML = "";
    }
  });

  // Core search function (for Enter key or icon click)
  function handleSearchSubmit() {
    const query = searchInput.value.trim();
    if (query !== "") {
      console.log("Redirecting to results for:", query);
      // Simulate fake results page redirect (adjust URL as needed)
      window.location.href = `results.html?q=${encodeURIComponent(query)}`;
    }
  }

  // Enter key triggers search
  searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      handleSearchSubmit();
    }
  });

  // Search icon click triggers search
  searchButton.addEventListener("click", handleSearchSubmit);
});


//document.addEventListener("click", function (e) {
 // if (!searchInput.contains(e.target) && !resultsContainer.contains(e.target)) {
   // resultsContainer.classList.remove("show");
   // resultsContainer.innerHTML = "";
 // }
//});



  // Click on search icon
  //searchButton.addEventListener("click", handleSearchSubmit);

  // Press Enter inside input
  //searchInput.addEventListener("keydown", function (e) {
   // if (e.key === "Enter") {
   //   handleSearchSubmit();
   // }
  //});

  function filterResults() {
    const location = locationSelect?.value || 'all';
    const category = categorySelect?.value || 'all';
    const subcategory = subcategorySelect?.value || 'all';

    results.innerHTML = `
      <p>Showing results for:</p>
      <ul>
        <li><strong>Location:</strong> ${location}</li>
        <li><strong>Category:</strong> ${category}</li>
        <li><strong>Subcategory:</strong> ${subcategory}</li>
      </ul>`;
  }

  categorySelect?.addEventListener('change', () => {
    const category = categorySelect.value;
    subcategorySelect.innerHTML = "";

    if (category in subcategories) {
      subcategorySelect.disabled = false;
      subcategories[category].forEach(sub => {
        const opt = document.createElement("option");
        opt.value = sub.toLowerCase();
        opt.textContent = sub;
        subcategorySelect.appendChild(opt);
      });
    } else {
      subcategorySelect.disabled = true;
      const opt = document.createElement("option");
      opt.value = "all";
      opt.textContent = "Select Category First";
      subcategorySelect.appendChild(opt);
    }

    filterResults();
  });

  [locationSelect, subcategorySelect].forEach(select => {
    select?.addEventListener('change', filterResults);
  });

  resetBtn?.addEventListener('click', () => {
    if (locationSelect) locationSelect.value = "all";
    if (categorySelect) categorySelect.value = "all";

    if (subcategorySelect) {
      subcategorySelect.innerHTML = '<option value="all">Select Category First</option>';
      subcategorySelect.disabled = true;
    }

    results.innerHTML = "";
  });

  document.querySelectorAll('.card-row').forEach(row => {
  row.addEventListener('wheel', (e) => {
    // Only scroll horizontally when Shift is not held (to avoid conflict with vertical scroll)
    if (e.deltaY !== 0 && !e.shiftKey) {
      e.preventDefault();
      row.scrollLeft += e.deltaY;
    }
  });
});

document.querySelectorAll('.scroll-arrow').forEach(arrow => {
  arrow.addEventListener('click', () => {
    const scrollContainer = arrow.previousElementSibling;
    scrollContainer.scrollBy({
      left: 200,
      behavior: 'smooth'
    });
  });
});

document.getElementById('scrollArrow').addEventListener('click', () => {
  document.getElementById('scrollContainer').scrollBy({ left: 200, behavior: 'smooth' });
});

