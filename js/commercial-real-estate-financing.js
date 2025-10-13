// Loan data

const loans = [
  {
    loanType: "Traditional CRE Loans",
    risk: "Low to medium",
    cost: "Low",
    term: "5-25 Years",
    bestFor: "Established businesses",
  },
  {
    loanType: "SBA 504 / 7a Loans",
    risk: "Low",
    cost: "Low to medium",
    term: "10-25 Years",
    bestFor: "Small businesses",
  },
  {
    loanType: "Revenue-Based",
    risk: "High",
    cost: "High",
    term: "Flexible",
    bestFor: "Revenue-rich, asset-light",
  },
  {
    loanType: "Lines of Credit",
    risk: "Medium",
    cost: "Medium",
    term: "Revolving",
    bestFor: "Ongoing capital needs",
  },
  {
    loanType: "Equipment Financing",
    risk: "Low to medium",
    cost: "Low",
    term: "1-7 Years",
    bestFor: "Equipment purchases",
  },
];

const tableBody = document.getElementById("loanComparison");

// Generate rows dynamically
loans.forEach((loan, index) => {
  const row = document.createElement("tr");
  row.className = index % 2 === 0 ? "bg-[#EEEFE35C]" : "bg-[#EEEFE3CC]";

  row.innerHTML = `
    <td class="py-5 px-6 font-medium text-[#003852] text-base sm:text-lg">${loan.loanType}</td>
    <td class="py-5 px-6 text-[#003852] text-base sm:text-lg">${loan.risk}</td>
    <td class="py-5 px-6 text-[#003852] text-base sm:text-lg">${loan.cost}</td>
    <td class="py-5 px-6 text-[#003852] text-base sm:text-lg">${loan.term}</td>
    <td class="py-5 px-6 text-[#003852] text-base sm:text-lg">${loan.bestFor}</td>
  `;
  `;
  `;

  tableBody.appendChild(row);
});

//steps

function initStepProgress(sectionSelector, defaultStep = 1) {
  const section = document.querySelector(sectionSelector);
  if (!section) return;

  const steps = section.querySelectorAll(".step");
  const progressLine = section.querySelector(".progress-line");
  if (!steps.length || !progressLine) return;

  function setActiveStep(stepNumber) {
    const totalSteps = steps.length;

    steps.forEach((step, index) => {
      const btn = step.querySelector(".step-btn");
      const circle = step.querySelector(".step-circle");

      if (!btn || !circle) return;

      if (index + 1 === stepNumber) {
        btn.classList.add("bg-[#7AA107]", "text-white");
        btn.classList.remove("bg-white", "text-[#003852]");
        circle.classList.add("bg-[#7AA107]");
        circle.classList.remove("bg-gray-300");
      } else {
        btn.classList.remove("bg-[#7AA107]", "text-white");
        btn.classList.add("bg-white", "text-[#003852]");
        circle.classList.remove("bg-[#7AA107]");
        circle.classList.add("bg-gray-300");
      }
    });

    // ✅ Update progress line width
    const firstCircle = steps[0].querySelector(".step-circle");
    const activeCircle = steps[stepNumber - 1].querySelector(".step-circle");

    const firstLeft = firstCircle.offsetLeft + firstCircle.offsetWidth / 2;
    const activeLeft = activeCircle.offsetLeft + activeCircle.offsetWidth / 2;

    progressLine.style.left = `${firstLeft}px`;
    progressLine.style.width = `${activeLeft - firstLeft}px`;
  }

  // Set default active step
  setActiveStep(defaultStep);

  // Click events
  steps.forEach((step) => {
    step.addEventListener("click", () => {
      const stepNumber = parseInt(step.dataset.step);
      setActiveStep(stepNumber);
    });
  });
}

// Initialize multiple sections
initStepProgress("#funds-section-6", 3);

//accordion
document.addEventListener("DOMContentLoaded", () => {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    const toggle = item.querySelector(".faq-toggle");

    question.addEventListener("click", () => {
      // Close all other items first
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.querySelector(".faq-answer").classList.add("hidden");
          otherItem.querySelector(".faq-toggle").textContent = "+";
        }
      });

      // Toggle current item
      answer.classList.toggle("hidden");

      // Change + to ×
      toggle.textContent = answer.classList.contains("hidden") ? "+" : "×";
    });
  });
});
