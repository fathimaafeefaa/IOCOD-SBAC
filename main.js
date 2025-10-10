
    // Loan data
    const loans = [
      {
        type: "SBA 7(a) Loan",
        best: "General use: working capital, refinancing, expansion",
        highlights: "Versatile, flexible, and the most common SBA loan"
      },
      {
        type: "SBA 504 Loan",
        best: "Real estate & large equipment purchases",
        highlights: "Long repayment terms, fixed rates, asset-focused"
      },
      {
        type: "SBA Microloan",
        best: "Startups & small projects (up to $50K)",
        highlights: "Great for early-stage businesses and inventory needs"
      },
      {
        type: "SBA Disaster Loan",
        best: "Recovery from natural disasters or economic downturns",
        highlights: "Emergency financial relief when you need it most",
      }
    ];

    const tableBody = document.getElementById("loanTableBody");

    // Generate rows dynamically
    loans.forEach((loan, index) => {
      const row = document.createElement("tr");
      row.className = index % 2 === 0 ? "bg-[#EEEFE35C] " : "bg-[#EEEFE3CC] ";

      row.innerHTML = `
        <td class="py-5 px-6 font-medium text-[#003852] font-normal text-lg">
          ${loan.type}
        </td>
        <td class="py-5 px-6 text-[#003852] font-normal text-lg">${loan.best}</td>
        <td class="py-5 px-6 text-[#003852] font-normal text-lg">${loan.highlights}</td>
      `;

      tableBody.appendChild(row);
    });



const steps = document.querySelectorAll(".step");
const progressLine = document.getElementById("progress");

function setActiveStep(stepNumber) {
  const totalSteps = steps.length;

  steps.forEach((step, index) => {
    const btn = step.querySelector(".step-btn");
    const circle = step.querySelector(".step-circle");

    if (index + 1 === stepNumber) {
      btn.classList.add("bg-[#7AA107]", "text-white");
      btn.classList.remove("bg-white", "text-[#003852]");
      circle.classList.add("bg-[#7AA107]");
      circle.classList.remove("bg-gray-200");
    } else {
      btn.classList.remove("bg-[#7AA107]", "text-white");
      btn.classList.add("bg-white", "text-[#003852]");
      circle.classList.remove("bg-[#7AA107]");
      circle.classList.add("bg-gray-300");
    }
  });

  
  const firstCircle = steps[0].querySelector(".step-circle");
  const lastCircle = steps[totalSteps - 1].querySelector(".step-circle");

  const container = progressLine.parentElement;
  const containerWidth = container.offsetWidth;

  const firstLeft = firstCircle.offsetLeft + firstCircle.offsetWidth / 2;
  const lastLeft = lastCircle.offsetLeft + lastCircle.offsetWidth / 2;

  const stepLeft = steps[stepNumber - 1].querySelector(".step-circle").offsetLeft + steps[stepNumber - 1].querySelector(".step-circle").offsetWidth / 2;

  // Progress width only goes up to the active step
  progressLine.style.left = `${firstLeft}px`;
  progressLine.style.width = `${stepLeft - firstLeft}px`;
}

// Default active step
setActiveStep(3);

// Click events
steps.forEach(step => {
  step.addEventListener("click", () => {
    const stepNumber = parseInt(step.dataset.step);
    setActiveStep(stepNumber);
  });
});



// Accordion
// Accordion
document.addEventListener("DOMContentLoaded", () => {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    const toggle = item.querySelector(".faq-toggle");

    question.addEventListener("click", () => {
      // Close all other items first
      faqItems.forEach(otherItem => {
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






// Loan data



//steps

function initStepProgress(sectionId, defaultStep = 1) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  const steps = section.querySelectorAll(".step");
  const progressLine = section.querySelector(".progress-line");
  if (!steps.length || !progressLine) return;

  function setActiveStep(stepNumber) {
    const totalSteps = steps.length;

    steps.forEach((step, index) => {
      const btn = step.querySelector(".step-btn");
      const circle = step.querySelector(".step-circle");

      if (index + 1 === stepNumber) {
        btn.classList.add("bg-[#7AA107]", "text-white");
        btn.classList.remove("bg-white", "text-[#003852]");
        circle.classList.add("bg-[#7AA107]");
        circle.classList.remove("bg-gray-200");
      } else {
        btn.classList.remove("bg-[#7AA107]", "text-white");
        btn.classList.add("bg-white", "text-[#003852]");
        circle.classList.remove("bg-[#7AA107]");
        circle.classList.add("bg-gray-300");
      }
    });

    // ✅ Progress line width calculation (based on first and active circle)
    const firstCircle = steps[0].querySelector(".step-circle");
    const activeCircle = steps[stepNumber - 1].querySelector(".step-circle");

    const firstLeft = firstCircle.offsetLeft + firstCircle.offsetWidth / 2;
    const activeLeft = activeCircle.offsetLeft + activeCircle.offsetWidth / 2;

    progressLine.style.left = `${firstLeft}px`;
    progressLine.style.width = `${activeLeft - firstLeft}px`;
  }

  // Default active step
  setActiveStep(defaultStep);

  // Click events for each step
  steps.forEach((step) => {
    step.addEventListener("click", () => {
      const stepNumber = parseInt(step.dataset.step);
      setActiveStep(stepNumber);
    });
  });
}

initStepProgress("funds-section-3", 3);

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
