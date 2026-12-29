
document.addEventListener("DOMContentLoaded", function () {

    const mainContainer = document.querySelector(".main-container");
    const jobSection = document.getElementById("job-analysis");
    const qualificationSection = document.getElementById("qualifications");

    if (!mainContainer || !jobSection) return;

    const jobCards = Array.from(document.querySelectorAll(".job-card"));
    const qualificationCards = Array.from(
        document.querySelectorAll(".qualification-card")
    );

    // إخفاء الأقسام الأصلية التي سنعرض نسخاً منها داخل التبويبة
    jobSection.hidden = true;

    if (qualificationSection) {
        qualificationSection.hidden = true;
    }

    // إنشاء قائمة المسميات المختصرة
    const menuSection = document.createElement("section");
    menuSection.id = "job-menu";
    menuSection.className = "retirement-section";

    menuSection.innerHTML = `
        <div class="section-title">
            <div>
                <h2>المسميات الوظيفية محل الدراسة</h2>
                <p>اختاري المسمى الوظيفي للاطلاع على تفاصيل التحليل.</p>
            </div>
            <span class="section-tag">4 من 8 مسميات</span>
        </div>
        <div class="job-menu-cards"></div>
    `;

    jobSection.parentNode.insertBefore(menuSection, jobSection);

    const menuCardsContainer =
        menuSection.querySelector(".job-menu-cards");

    // إنشاء تبويبة التفاصيل المستقلة
    const detailsPage = document.createElement("section");
    detailsPage.id = "job-details";
    detailsPage.className = "job-details-page";
    detailsPage.hidden = true;

    mainContainer.appendChild(detailsPage);

    let savedElements = [];

    // إنشاء بطاقات المسميات المختصرة
    jobCards.forEach(function (card, index) {

        const name = card.querySelector("h3").textContent.trim();

        const count = card.querySelector(
            ".job-card-head span:not(.job-status)"
        )?.textContent.trim() || "";

        const status = card.querySelector(".job-status")?.textContent.trim()
            || "تحليل أولي";

        const menuCard = document.createElement("article");
        menuCard.className = "job-menu-card";

        menuCard.innerHTML = `
            <div class="menu-card-top">
                <div>
                    <h3>${name}</h3>
                    <span class="menu-card-count">${count}</span>
                </div>
                <span class="menu-card-status">${status}</span>
            </div>

            <button type="button" class="details-button">
                عرض التفاصيل ←
            </button>
        `;

        menuCard.querySelector(".details-button").addEventListener(
            "click",
            function () {
                openJobDetails(index);
            }
        );

        menuCardsContainer.appendChild(menuCard);
    });

    // إنشاء عنوان فرعي داخل تبويبة التفاصيل
    function addHeading(text) {

        const heading = document.createElement("h2");
        heading.className = "details-subheading";
        heading.textContent = text;

        detailsPage.appendChild(heading);
    }

    // فتح تفاصيل المسمى المختار
    function openJobDetails(index) {

        const jobCard = jobCards[index];
        const qualificationCard = qualificationCards[index];

        if (!jobCard) return;

        detailsPage.innerHTML = "";

        // بداية التبويبة: اسم المسمى فقط
        const title = document.createElement("div");
        title.className = "detail-heading";

        const name = document.createElement("h1");
        name.textContent = jobCard.querySelector("h3").textContent.trim();

        const subtitle = document.createElement("p");
        subtitle.textContent = "تحليل الوصف الوظيفي والمهام والمؤهلات";

        title.appendChild(name);
        title.appendChild(subtitle);

        detailsPage.appendChild(title);

        // أولاً: تحليل الوصف الوظيفي والمهام
        addHeading("تحليل الوصف الوظيفي والمهام");
        detailsPage.appendChild(jobCard.cloneNode(true));

        // ثانياً: المؤهلات والتخصصات
        if (qualificationCard) {
            addHeading("المؤهلات العلمية والتخصصات");
            detailsPage.appendChild(
                qualificationCard.cloneNode(true)
            );
        }

        // ثالثاً: التحليلات المستقبلية والتوصيات
        const futureSections = Array.from(
            document.querySelectorAll(".placeholder-section")
        );

        if (futureSections.length > 0) {

            addHeading("التحليلات المستقبلية");

            futureSections.forEach(function (section) {
                detailsPage.appendChild(section.cloneNode(true));
            });
        }

        // زر العودة في نهاية التبويبة
        const bottomArea = document.createElement("div");
        bottomArea.className = "detail-bottom";

        const backButton = document.createElement("button");
        backButton.type = "button";
        backButton.className = "back-button";
        backButton.textContent = "العودة إلى المسميات الوظيفية";

        backButton.addEventListener("click", closeJobDetails);

        bottomArea.appendChild(backButton);
        detailsPage.appendChild(bottomArea);

        // حفظ حالة عناصر الصفحة الرئيسية وإخفاؤها
        savedElements = [];

        // إخفاء كل عناصر الصفحة الموجودة خارج الحاوية الرئيسية
        Array.from(document.body.children).forEach(function (element) {

            if (element !== mainContainer) {

                savedElements.push({
                    element: element,
                    hidden: element.hidden
                });

                element.hidden = true;
            }
        });

        // إخفاء جميع أقسام الصفحة الرئيسية داخل الحاوية
        Array.from(mainContainer.children).forEach(function (element) {

            if (element !== detailsPage) {

                savedElements.push({
                    element: element,
                    hidden: element.hidden
                });

                element.hidden = true;
            }
        });

        // إظهار تبويبة المسمى وحدها
        detailsPage.hidden = false;

        document.body.classList.add("detail-mode");

        window.scrollTo(0, 0);
    }

    // العودة إلى الشاشة الرئيسية
    function closeJobDetails() {

        detailsPage.hidden = true;

        // استعادة جميع عناصر الصفحة كما كانت
        savedElements.forEach(function (item) {
            item.element.hidden = item.hidden;
        });

        savedElements = [];

        document.body.classList.remove("detail-mode");

        window.scrollTo(0, 0);
    }

});
