// Navigation functionality
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger")
  const navMenu = document.querySelector(".nav-menu")
  const navLinks = document.querySelectorAll(".nav-link")
  const pages = document.querySelectorAll(".page")

  // Mobile menu toggle
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active")
    navMenu.classList.toggle("active")
  })

  // Page navigation
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()

      // Remove active class from all links and pages
      navLinks.forEach((l) => l.classList.remove("active"))
      pages.forEach((p) => p.classList.remove("active"))

      // Add active class to clicked link
      this.classList.add("active")

      // Show corresponding page
      const targetPage = this.getAttribute("data-page")
      document.getElementById(targetPage).classList.add("active")

      // Close mobile menu
      hamburger.classList.remove("active")
      navMenu.classList.remove("active")
    })
  })

  // Initialize gallery and savings
  loadGallery()
  loadSavings()
  updateBalance()
})

// Gallery functionality
const galleryData = JSON.parse(localStorage.getItem("anniversaryGallery")) || []

function loadGallery() {
  const galleryGrid = document.getElementById("galleryGrid")
  galleryGrid.innerHTML = ""

  galleryData.forEach((item, index) => {
    const galleryItem = document.createElement("div")
    galleryItem.className = "gallery-item"

    const mediaElement = item.type.startsWith("image/")
      ? `<img src="${item.data}" alt="Gallery Image" onclick="openModal('${item.data}', '${item.type}')">`
      : `<video src="${item.data}" onclick="openModal('${item.data}', '${item.type}')"></video>`

    galleryItem.innerHTML = `
            ${mediaElement}
            <div class="gallery-item-info">
                <button class="delete-btn" onclick="deleteGalleryItem(${index})">Hapus</button>
            </div>
        `

    galleryGrid.appendChild(galleryItem)
  })
}

document.getElementById("fileInput").addEventListener("change", (e) => {
  const files = Array.from(e.target.files)

  files.forEach((file) => {
    if (file.type.startsWith("image/") || file.type.startsWith("video/")) {
      const reader = new FileReader()
      reader.onload = (e) => {
        galleryData.push({
          data: e.target.result,
          type: file.type,
          name: file.name,
          date: new Date().toISOString(),
        })

        localStorage.setItem("anniversaryGallery", JSON.stringify(galleryData))
        loadGallery()
      }
      reader.readAsDataURL(file)
    }
  })

  // Reset file input
  e.target.value = ""
})

function deleteGalleryItem(index) {
  if (confirm("Apakah Anda yakin ingin menghapus item ini?")) {
    galleryData.splice(index, 1)
    localStorage.setItem("anniversaryGallery", JSON.stringify(galleryData))
    loadGallery()
  }
}

function openModal(src, type) {
  const modal = document.getElementById("mediaModal")
  const modalContainer = document.getElementById("modalMediaContainer")

  const mediaElement = type.startsWith("image/")
    ? `<img src="${src}" alt="Gallery Image">`
    : `<video src="${src}" controls></video>`

  modalContainer.innerHTML = mediaElement
  modal.style.display = "block"
}

// Modal close functionality
document.querySelector(".close").addEventListener("click", () => {
  document.getElementById("mediaModal").style.display = "none"
})

window.addEventListener("click", (e) => {
  const modal = document.getElementById("mediaModal")
  if (e.target === modal) {
    modal.style.display = "none"
  }
})

// Savings functionality
const savingsData = JSON.parse(localStorage.getItem("anniversarySavings")) || []

function loadSavings() {
  const tableBody = document.getElementById("savingsTableBody")
  tableBody.innerHTML = ""

  let runningBalance = 0

  savingsData.forEach((entry, index) => {
    runningBalance += (entry.income || 0) - (entry.expense || 0)

    const row = document.createElement("tr")
    row.innerHTML = `
            <td>${formatDate(entry.date)}</td>
            <td>${entry.description}</td>
            <td>${entry.income ? formatCurrency(entry.income) : "-"}</td>
            <td>${entry.expense ? formatCurrency(entry.expense) : "-"}</td>
            <td>${formatCurrency(runningBalance)}</td>
            <td><button class="delete-row-btn" onclick="deleteSavingsEntry(${index})">Hapus</button></td>
        `
    tableBody.appendChild(row)
  })
}

function addSavingsEntry() {
  const date = document.getElementById("savingsDate").value
  const description = document.getElementById("savingsDescription").value
  const income = Number.parseFloat(document.getElementById("savingsIncome").value) || 0
  const expense = Number.parseFloat(document.getElementById("savingsExpense").value) || 0

  if (!date || !description) {
    alert("Mohon isi tanggal dan keterangan!")
    return
  }

  if (income === 0 && expense === 0) {
    alert("Mohon isi pemasukkan atau pengeluaran!")
    return
  }

  const entry = {
    date: date,
    description: description,
    income: income > 0 ? income : null,
    expense: expense > 0 ? expense : null,
  }

  savingsData.push(entry)
  localStorage.setItem("anniversarySavings", JSON.stringify(savingsData))

  // Clear form
  document.getElementById("savingsDate").value = ""
  document.getElementById("savingsDescription").value = ""
  document.getElementById("savingsIncome").value = ""
  document.getElementById("savingsExpense").value = ""

  loadSavings()
  updateBalance()
}

function deleteSavingsEntry(index) {
  if (confirm("Apakah Anda yakin ingin menghapus entri ini?")) {
    savingsData.splice(index, 1)
    localStorage.setItem("anniversarySavings", JSON.stringify(savingsData))
    loadSavings()
    updateBalance()
  }
}

function updateBalance() {
  const totalBalance = savingsData.reduce((total, entry) => {
    return total + (entry.income || 0) - (entry.expense || 0)
  }, 0)

  document.getElementById("totalBalance").textContent = formatCurrency(totalBalance)
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount)
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
}

// Set today's date as default for savings form
document.addEventListener("DOMContentLoaded", () => {
  const today = new Date().toISOString().split("T")[0]
  document.getElementById("savingsDate").value = today
})

// Add some interactive animations
document.addEventListener("DOMContentLoaded", () => {
  // Animate elements on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe timeline items
  document.querySelectorAll(".timeline-item").forEach((item) => {
    item.style.opacity = "0"
    item.style.transform = "translateY(30px)"
    item.style.transition = "all 0.6s ease"
    observer.observe(item)
  })

  // Observe gallery items
  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.style.opacity = "0"
    item.style.transform = "translateY(30px)"
    item.style.transition = "all 0.6s ease"
    observer.observe(item)
  })
})
