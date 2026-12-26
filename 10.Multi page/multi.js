let slide = document.querySelectorAll(".slide");

let slideIndex;

function showSlide(){
    slide[index].classList.remove("active");
    index++;
    if (index >=slide.length){
        index = 0;
    }
    slide[index].classList.add("active");
}
setInterval(showSlide,3000);

// 

/* Image Slider */

const slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {
    if (slides.length === 0) {
        return;
    }

    slides[index].classList.remove("active");

    index++;

    if (index >= slides.length) {
        index = 0;
    }

    slides[index].classList.add("active");
}

if (slides.length > 1) {
    setInterval(showSlide, 3000);
}


/* Course Details */

const courses = {
    web: {
        title: "Web Development",
        details: `Course Details:

HTML: Website ka structure banana.
CSS: Website ko design aur style karna.
JavaScript: Website ko interactive banana.
Bootstrap: Responsive website banana.

What You Will Learn:
- Website development basics
- Responsive web design
- Interactive website features`
    },

    graphic: {
        title: "Graphic Design",
        details: `Course Details:

Photoshop: Images ki editing karna.
Illustrator: Logos aur vector graphics banana.
CorelDRAW: Posters aur print designs banana.

What You Will Learn:
- Logo designing
- Poster designing
- Creative graphic design`
    },

    office: {
        title: "MS Office",
        details: `Course Details:

MS Word: Documents banana.
MS Excel: Data aur calculations karna.
PowerPoint: Presentations banana.
MS Access: Database manage karna.

What You Will Learn:
- Document preparation
- Spreadsheet basics
- Presentation designing
- Database basics`
    }
};


/* Open Popup */

function showCourse(courseName) {
    const course = courses[courseName];

    if (!course) {
        return;
    }

    document.getElementById("courseTitle").textContent =
        course.title;

    document.getElementById("courseDetails").textContent =
        course.details;

    document.getElementById("coursePopup").style.display = "flex";
}


/* Close Popup */

function closeCourse() {
    document.getElementById("coursePopup").style.display = "none";
}


/* Close Popup by Clicking Outside */

const coursePopup = document.getElementById("coursePopup");

coursePopup.addEventListener("click", function (event) {
    if (event.target === coursePopup) {
        closeCourse();
    }
});


/* Close Popup with Escape Key */

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeCourse();
    }
});

