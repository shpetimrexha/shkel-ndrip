// Faqja Rreth nesh: pyetjet merren nga një fajll JSON me fetch().
// Shënim: fetch() punon vetëm kur faqja hapet me Live Server ose online.

const questionList = document.querySelector("#questionList");

fetch("data/pyetjet.json")
    .then(function(response) {
        if (!response.ok) {
            throw new Error("Pyetjet nuk u gjetën.");
        }

        return response.json();
    })
    .then(function(questions) {
        questionList.innerHTML = "";

        questions.forEach(function(item) {
            const box = document.createElement("div");
            const heading = document.createElement("h3");
            const button = document.createElement("button");
            const answer = document.createElement("p");

            box.classList.add("question");
            button.classList.add("question-button");
            button.textContent = item.question;
            answer.textContent = item.answer;

            heading.appendChild(button);
            box.appendChild(heading);
            box.appendChild(answer);
            questionList.appendChild(box);

            // Përgjigjja fillon e fshehur dhe hapet me efekt rrëshqitës.
            $(answer).hide();
            button.addEventListener("click", function() {
                button.classList.toggle("open");
                $(answer).slideToggle(250);
            });
        });
    })
    .catch(function(error) {
        console.log("Error:", error);
        questionList.innerHTML = "<p>Pyetjet nuk u ngarkuan. Hapeni faqen me Live Server ose provoni përsëri.</p>";
    });
