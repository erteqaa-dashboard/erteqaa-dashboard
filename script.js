document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. العناصر الرئيسية في الصفحة
    // ==========================================

    const mainContainer = document.querySelector(".main-container");
    const jobSection = document.getElementById("job-analysis");

    if (!mainContainer || !jobSection) {
        console.error("تعذر العثور على عناصر الصفحة الرئيسية.");
        return;
    }

    const jobCards = Array.from(
        jobSection.querySelectorAll(".job-card")
    );

    // إخفاء بطاقات التحليل التفصيلية من الصفحة الرئيسية
    jobSection.hidden = true;

    // ==========================================
    // 2. إنشاء قائمة المسميات المختصرة
    // ==========================================

    const menuSection = document.createElement("section");

    menuSection.id = "job-menu";
    menuSection.className = "retirement-section";

    menuSection.innerHTML = `
        <div class="section-title">
            <div>
                <h2>المسميات الوظيفية محل الدراسة</h2>
                <p>اختاري المسمى للاطلاع على تفاصيل الدراسة والمقترحات التطويرية.</p>
            </div>

            <span class="section-tag">4 مسميات وظيفية</span>
        </div>

        <div class="job-menu-cards"></div>
    `;

    jobSection.parentNode.insertBefore(menuSection, jobSection);

    const menuContainer = menuSection.querySelector(".job-menu-cards");

    // ==========================================
    // 3. إنشاء صفحة التفاصيل المستقلة
    // ==========================================

    const detailsPage = document.createElement("section");

    detailsPage.id = "job-details";
    detailsPage.className = "job-details-page";
    detailsPage.hidden = true;

    mainContainer.appendChild(detailsPage);

    let savedElements = [];

    // ==========================================
    // 4. بيانات موظفي وظيفة مراسل
    // ==========================================

    const employees = [
        {
            number: 1,
            department: "مكتب المدير العام",
            grade: 17,
            target: "كاتب شؤون إدارية"
        },
        {
            number: 2,
            department: "دائرة الموارد البشرية",
            grade: 17,
            target: "كاتب شؤون موظفين"
        },
        {
            number: 3,
            department: "مكتب المدير العام",
            grade: 17,
            target: "كاتب شؤون إدارية"
        },
        {
            number: 4,
            department: "دائرة الشؤون المالية",
            grade: 16,
            target: "كاتب شؤون مالية"
        },
        {
            number: 5,
            department: "دائرة المناقصات والعقود",
            grade: 16,
            target: "كاتب شؤون إدارية"
        },
        {
            number: 6,
            department: "دائرة الشؤون الإدارية",
            grade: 13,
            target: "كاتب شؤون إدارية"
        }
    ];

    // ==========================================
    // 5. بيانات موظفي وظيفة معاون خدمة
    // ==========================================

    const serviceAssistantEmployees = [
        {
            number: 1,
            section: "مكتب مدير الدائرة",
            department: "دائرة المناقصات والعقود",
            directorate: "المديرية العامة للشؤون الإدارية والمالية",
            qualification: "الثالث الابتدائي",
            grade: 17,
            requiredQualification: "الثانوية العامة",
            requiredGrade: 16,
            target: "كاتب شؤون إدارية"
        },
        {
            number: 2,
            section: "مكتب مدير الدائرة",
            department: "دائرة الشؤون الإدارية",
            directorate: "المديرية العامة للشؤون الإدارية والمالية",
            qualification: "الابتدائية",
            grade: 14,
            requiredQualification: "الثانوية العامة",
            requiredGrade: 16,
            target: "كاتب شؤون إدارية"
        }
    ];

    // ==========================================
    // 6. إنشاء بطاقات القائمة الرئيسية
    // ==========================================

    jobCards.forEach(function (card, index) {

        const name =
            card.querySelector("h3")?.textContent.trim() || "";

        const count =
            card.querySelector(
                ".job-card-head span:not(.job-status)"
            )?.textContent.trim() || "";

        const status =
            card.querySelector(".job-status")?.textContent.trim()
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
                عرض المقترح التطويري ←
            </button>
        `;

        menuCard.querySelector("button").addEventListener(
            "click",
            function () {
                openJobDetails(index);
            }
        );

        menuContainer.appendChild(menuCard);
    });

    // ==========================================
    // 7. دالة إنشاء بطاقات المعلومات
    // ==========================================

    function infoCard(label, value, description, extraClass = "") {

        return `
            <article class="proposal-box ${extraClass}">

                <span class="proposal-label">${label}</span>

                <strong class="proposal-value">${value}</strong>

                <span class="proposal-description">
                    ${description}
                </span>

            </article>
        `;
    }

    // ==========================================
    // 8. دالة عناوين الأقسام
    // ==========================================

    function sectionHeading(title, subtitle = "") {

        return `
            <div class="proposal-heading">

                <h2>${title}</h2>

                ${subtitle ? `<p>${subtitle}</p>` : ""}

            </div>
        `;
    }

    // ==========================================
    // 9. تفاصيل وظيفة مراسل
    // ==========================================

    function renderMessengerDetails() {

        const grade17 = employees.filter(
            e => e.grade === 17
        ).length;

        const grade16 = employees.filter(
            e => e.grade === 16
        ).length;

        const grade13 = employees.filter(
            e => e.grade === 13
        ).length;

        let html = `

            ${sectionHeading(
                "ملخص الحالة",
                "البيانات الأساسية لشاغلي وظيفة مراسل"
            )}

            <div class="proposal-grid">

                ${infoCard(
                    "عدد الشاغلين",
                    "6",
                    "موظفون مشمولون بالدراسة"
                )}

                ${infoCard(
                    "المؤهل المستهدف",
                    "الثانوية العامة",
                    "التحقق من المؤهل واستكماله عند الحاجة"
                )}

                ${infoCard(
                    "الشهادة الرقمية",
                    "IC3",
                    "مقترحة لجميع الموظفين"
                )}

                ${infoCard(
                    "شرط الدرجة المالية",
                    "16",
                    "وفق شرط الانتقال المذكور في الدراسة"
                )}

            </div>

            ${sectionHeading(
                "المسار الوظيفي ومتطلبات الانتقال",
                "المراحل والمتطلبات المقترحة للانتقال من وظيفة مراسل إلى الوظائف المستهدفة"
            )}

            <div class="integrated-pathway">

                <div class="integrated-stage current-stage">

                    <div class="integrated-stage-number">01</div>

                    <div class="integrated-stage-content">

                        <span class="integrated-stage-label">
                            المسمى الوظيفي الحالي
                        </span>

                        <h3>مراسل</h3>

                        <p>6 موظفين مشمولين بالدراسة</p>

                    </div>

                </div>

                <div class="integrated-connector">
                    <span></span>
                    <small>التأهيل والاستيفاء</small>
                    <span></span>
                </div>

                <div class="integrated-stage requirements-stage">

                    <div class="integrated-stage-number">02</div>

                    <div class="integrated-stage-content">

                        <span class="integrated-stage-label">
                            متطلبات التأهيل والانتقال
                        </span>

                        <h3>استيفاء المتطلبات الأساسية والتخصصية</h3>

                        <div class="integrated-requirements-grid">

                            <article class="integrated-requirement">

                                <span class="integrated-requirement-icon">01</span>

                                <div>
                                    <span>المؤهل الأكاديمي</span>
                                    <strong>الثانوية العامة</strong>
                                    <p>
                                        التحقق من المؤهل الحالي واستكمال الثانوية
                                        لمن لم يحصل عليها.
                                    </p>
                                </div>

                            </article>

                            <article class="integrated-requirement">

                                <span class="integrated-requirement-icon">02</span>

                                <div>
                                    <span>التأهيل الرقمي</span>
                                    <strong>شهادة IC3</strong>
                                    <p>
                                        شهادة مقترحة لجميع الموظفين الستة
                                        لتعزيز المهارات الرقمية.
                                    </p>
                                </div>

                            </article>

                            <article class="integrated-requirement">

                                <span class="integrated-requirement-icon">03</span>

                                <div>
                                    <span>الدرجة المالية</span>
                                    <strong>الدرجة 16</strong>
                                    <p>
                                        استيفاء شرط الدرجة المالية المحدد
                                        للانتقال إلى الوظيفة المستهدفة.
                                    </p>
                                </div>

                            </article>

                            <article class="integrated-requirement">

                                <span class="integrated-requirement-icon">04</span>

                                <div>
                                    <span>التأهيل التخصصي</span>
                                    <strong>دورات مرتبطة بالمسار</strong>
                                    <p>
                                        تدريب تخصصي يتناسب مع طبيعة الوظيفة
                                        المستهدفة وموقع الموظف التنظيمي.
                                    </p>
                                </div>

                            </article>

                        </div>

                    </div>

                </div>

                <div class="integrated-connector">
                    <span></span>
                    <small>الوظائف المستهدفة</small>
                    <span></span>
                </div>

                <div class="integrated-stage target-stage">

                    <div class="integrated-stage-number">03</div>

                    <div class="integrated-stage-content">

                        <span class="integrated-stage-label">
                            الوظائف المستهدفة مبدئياً
                        </span>

                        <div class="integrated-targets">

                            <div class="integrated-target">
                                <span>01</span>
                                <strong>كاتب شؤون إدارية</strong>
                            </div>

                            <div class="integrated-target">
                                <span>02</span>
                                <strong>كاتب شؤون موظفين</strong>
                            </div>

                            <div class="integrated-target">
                                <span>03</span>
                                <strong>كاتب شؤون مالية</strong>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="proposal-note">

                <strong>تنبيه:</strong>

                لا يعني استكمال المؤهلات والشهادات والدورات الانتقال التلقائي.
                ويظل الانتقال خاضعاً لمتطلبات شغل الوظائف المعتمدة،
                والاحتياج الفعلي، والموافقات الإدارية.

            </div>

            ${sectionHeading(
                "توزيع الموظفين حسب الدرجة المالية",
                "قراءة الوضع الحالي للموظفين بالنسبة إلى شرط الدرجة 16"
            )}

            <div class="grade-summary">

                <article class="grade-box">

                    <strong>${grade17}</strong>
                    <span>موظفون</span>

                    <h3>الدرجة 17</h3>

                    <p>لم يبلغوا الدرجة 16 بعد.</p>

                    <span class="grade-status pending">
                        يحتاجون استيفاء الشرط
                    </span>

                </article>

                <article class="grade-box">

                    <strong>${grade16}</strong>
                    <span>موظفان</span>

                    <h3>الدرجة 16</h3>

                    <p>استوفوا شرط الدرجة المالية.</p>

                    <span class="grade-status ready">
                        مستوفون لشرط الدرجة
                    </span>

                </article>

                <article class="grade-box">

                    <strong>${grade13}</strong>
                    <span>موظف</span>

                    <h3>الدرجة 13</h3>

                    <p>تجاوز الدرجة 16.</p>

                    <span class="grade-status ready">
                        تجاوز شرط الدرجة
                    </span>

                </article>

            </div>

            ${sectionHeading(
                "التوزيع الوظيفي المقترح",
                "الوظيفة المستهدفة لكل موظف وفق موقعه التنظيمي مبدئياً"
            )}

            <div class="employee-table-wrapper">

                <table class="employee-proposal-table">

                    <thead>
                        <tr>
                            <th>الموظف</th>
                            <th>جهة العمل الحالية</th>
                            <th>الدرجة الحالية</th>
                            <th>الوظيفة المستهدفة مبدئياً</th>
                            <th>حالة الدرجة</th>
                        </tr>
                    </thead>

                    <tbody>
        `;

        employees.forEach(function (employee) {

            const gradeStatus = employee.grade === 17
                ? "بانتظار بلوغ الدرجة 16"
                : employee.grade === 16
                    ? "مستوفٍ لشرط الدرجة"
                    : "متجاوز للدرجة 16";

            const statusClass = employee.grade === 17
                ? "table-status-pending"
                : "table-status-ready";

            html += `
                <tr>

                    <td>
                        <strong>الموظف ${employee.number}</strong>
                    </td>

                    <td>${employee.department}</td>

                    <td>
                        <span class="table-grade">
                            ${employee.grade}
                        </span>
                    </td>

                    <td>
                        <strong class="table-target">
                            ${employee.target}
                        </strong>
                    </td>

                    <td>
                        <span class="table-status ${statusClass}">
                            ${gradeStatus}
                        </span>
                    </td>

                </tr>
            `;
        });

        html += `
                    </tbody>

                </table>

            </div>

            <div class="proposal-note">

                <strong>ملاحظة منهجية:</strong>

                الترشيحات الوظيفية أولية، وتحتاج إلى مطابقة متطلبات
                الوظائف المستهدفة وأوصافها الرسمية قبل اعتمادها.

                كما يجب التحقق من المؤهل الدراسي الفعلي لكل موظف قبل تحديد
                الحاجة إلى استكمال الثانوية العامة.

            </div>

        `;

        return html;
    }

    // ==========================================
    // 10. تفاصيل وظيفة معاون خدمة
    // ==========================================

    function renderServiceAssistantDetails() {

        const grade17 = serviceAssistantEmployees.filter(
            employee => employee.grade === 17
        ).length;

        const grade14 = serviceAssistantEmployees.filter(
            employee => employee.grade === 14
        ).length;

        let html = `

            ${sectionHeading(
                "ملخص الحالة",
                "البيانات الأساسية لشاغلي وظيفة معاون خدمة"
            )}

            <div class="proposal-grid">

                ${infoCard(
                    "عدد الشاغلين",
                    "2",
                    "موظفان مشمولان بالدراسة"
                )}

                ${infoCard(
                    "المؤهل المستهدف",
                    "الثانوية العامة",
                    "التحقق من المؤهل واستكماله عند الحاجة"
                )}

                ${infoCard(
                    "الشهادة الرقمية",
                    "IC3",
                    "مقترحة للموظفين الاثنين"
                )}

                ${infoCard(
                    "شرط الدرجة المالية",
                    "16",
                    "وفق شرط الانتقال المذكور في الدراسة"
                )}

            </div>

            ${sectionHeading(
                "المسار الوظيفي ومتطلبات الانتقال",
                "المراحل والمتطلبات المقترحة للانتقال من وظيفة معاون خدمة إلى وظيفة كاتب شؤون إدارية"
            )}

            <div class="integrated-pathway">

                <div class="integrated-stage current-stage">

                    <div class="integrated-stage-number">01</div>

                    <div class="integrated-stage-content">

                        <span class="integrated-stage-label">
                            المسمى الوظيفي الحالي
                        </span>

                        <h3>معاون خدمة</h3>

                        <p>موظفان مشمولان بالدراسة</p>

                    </div>

                </div>

                <div class="integrated-connector">
                    <span></span>
                    <small>التأهيل والاستيفاء</small>
                    <span></span>
                </div>

                <div class="integrated-stage requirements-stage">

                    <div class="integrated-stage-number">02</div>

                    <div class="integrated-stage-content">

                        <span class="integrated-stage-label">
                            متطلبات التأهيل والانتقال
                        </span>

                        <h3>استيفاء المتطلبات الأساسية والتخصصية</h3>

                        <div class="integrated-requirements-grid">

                            <article class="integrated-requirement">

                                <span class="integrated-requirement-icon">01</span>

                                <div>
                                    <span>المؤهل الأكاديمي</span>
                                    <strong>الثانوية العامة</strong>
                                    <p>
                                        التحقق من المؤهل الحالي واستكمال الثانوية
                                        لمن لم يحصل عليها.
                                    </p>
                                </div>

                            </article>

                            <article class="integrated-requirement">

                                <span class="integrated-requirement-icon">02</span>

                                <div>
                                    <span>التأهيل الرقمي</span>
                                    <strong>شهادة IC3</strong>
                                    <p>
                                        شهادة مقترحة للموظفين الاثنين
                                        لتعزيز المهارات الرقمية.
                                    </p>
                                </div>

                            </article>

                            <article class="integrated-requirement">

                                <span class="integrated-requirement-icon">03</span>

                                <div>
                                    <span>الدرجة المالية</span>
                                    <strong>الدرجة 16</strong>
                                    <p>
                                        استيفاء شرط الدرجة المالية المحدد
                                        للانتقال إلى الوظيفة المستهدفة.
                                    </p>
                                </div>

                            </article>

                            <article class="integrated-requirement">

                                <span class="integrated-requirement-icon">04</span>

                                <div>
                                    <span>التأهيل التخصصي</span>
                                    <strong>دورات مرتبطة بالمسار</strong>
                                    <p>
                                        الالتحاق بالدورات التدريبية والتأهيلية
                                        المناسبة لطبيعة الوظيفة المستهدفة.
                                    </p>
                                </div>

                            </article>

                        </div>

                    </div>

                </div>

                <div class="integrated-connector">
                    <span></span>
                    <small>الوظيفة المستهدفة</small>
                    <span></span>
                </div>

                <div class="integrated-stage target-stage">

                    <div class="integrated-stage-number">03</div>

                    <div class="integrated-stage-content">

                        <span class="integrated-stage-label">
                            الوظيفة المستهدفة مبدئياً
                        </span>

                        <div class="integrated-targets">

                            <div class="integrated-target">
                                <span>01</span>
                                <strong>كاتب شؤون إدارية</strong>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="proposal-note">

                <strong>تنبيه:</strong>

                لا يعني استكمال المؤهلات والشهادات والدورات
                الانتقال التلقائي إلى وظيفة كاتب شؤون إدارية.
                ويظل الانتقال خاضعاً لمتطلبات شغل الوظائف المعتمدة،
                والاحتياج الفعلي، والموافقات الإدارية.

            </div>

            ${sectionHeading(
                "توزيع الموظفين حسب الدرجة المالية",
                "قراءة الوضع الحالي للموظفين بالنسبة إلى شرط الدرجة 16"
            )}

            <div class="grade-summary">

                <article class="grade-box">

                    <strong>${grade17}</strong>

                    <span>موظف</span>

                    <h3>الدرجة 17</h3>

                    <p>لم يبلغ الدرجة 16 بعد.</p>

                    <span class="grade-status pending">
                        يحتاج استيفاء شرط الدرجة
                    </span>

                </article>

                <article class="grade-box">

                    <strong>${grade14}</strong>

                    <span>موظف</span>

                    <h3>الدرجة 14</h3>

                    <p>تجاوز الدرجة 16.</p>

                    <span class="grade-status ready">
                        تجاوز شرط الدرجة
                    </span>

                </article>

            </div>

            ${sectionHeading(
                "التوزيع الوظيفي المقترح",
                "الوظيفة المستهدفة لكل موظف وفق موقعه التنظيمي"
            )}

            <div class="employee-table-wrapper">

                <table class="employee-proposal-table">

                    <thead>
                        <tr>
                            <th>الموظف</th>
                            <th>القسم</th>
                            <th>الدائرة</th>
                            <th>المؤهل الحالي</th>
                            <th>المؤهل المطلوب</th>
                            <th>الدرجة الحالية</th>
                            <th>الدرجة المطلوبة</th>
                            <th>الوظيفة المستهدفة</th>
                            <th>حالة الدرجة</th>
                        </tr>
                    </thead>

                    <tbody>

                        ${serviceAssistantEmployees.map(function (employee) {

                            const gradeStatus = employee.grade === 17
                                ? "بانتظار بلوغ الدرجة 16"
                                : "متجاوز للدرجة 16";

                            const statusClass = employee.grade === 17
                                ? "table-status-pending"
                                : "table-status-ready";

                            return `
                                <tr>

                                    <td>
                                        <strong>الموظف ${employee.number}</strong>
                                    </td>

                                    <td>${employee.section}</td>

                                    <td>${employee.department}</td>

                                    <td>${employee.qualification}</td>

                                    <td>
                                        <strong>${employee.requiredQualification}</strong>
                                    </td>

                                    <td>
                                        <span class="table-grade">
                                            ${employee.grade}
                                        </span>
                                    </td>

                                    <td>
                                        <strong class="table-target">
                                            ${employee.requiredGrade}
                                        </strong>
                                    </td>

                                    <td>
                                        <strong class="table-target">
                                            ${employee.target}
                                        </strong>
                                    </td>

                                    <td>
                                        <span class="table-status ${statusClass}">
                                            ${gradeStatus}
                                        </span>
                                    </td>

                                </tr>
                            `;
                        }).join("")}

                    </tbody>

                </table>

            </div>

            <div class="proposal-note">

                <strong>ملاحظة منهجية:</strong>

                تم تحديد وظيفة كاتب شؤون إدارية كمسار وظيفي مقترح
                للموظفين الاثنين، استناداً إلى المسار المحدد في الدراسة.

                ويظل الترشيح أولياً ويحتاج إلى مطابقة المؤهلات
                والمهام الفعلية مع الوصف الوظيفي المعتمد.

            </div>

        `;

        return html;
    }

    // ==========================================
    // 11. تفاصيل المسميات الأخرى
    // ==========================================

    function renderOtherJobDetails(card) {

        const name =
            card.querySelector("h3")?.textContent.trim() || "";

        const count =
            card.querySelector(
                ".job-card-head span:not(.job-status)"
            )?.textContent.trim() || "";

        // موزع بريد: مقترح تأهيلي مستقبلي دون شاغلين حالياً
        if (name === "موزع بريد") {

            return `

                ${sectionHeading(
                    "ملخص الحالة",
                    "الوضع الحالي والتوجه التأهيلي المقترح لمسمى موزع بريد"
                )}

                <div class="proposal-grid">

                    ${infoCard(
                        "عدد الشاغلين",
                        "0",
                        "لا يوجد شاغلون حالياً"
                    )}

                    ${infoCard(
                        "حالة الإشغال",
                        "غير مشغول",
                        "المسمى غير مشغول في الوقت الحالي"
                    )}

                    ${infoCard(
                        "المؤهل المقترح",
                        "الثانوية العامة",
                        "متطلب تأهيلي مقترح لشاغلي المسمى مستقبلاً"
                    )}

                    ${infoCard(
                        "الشهادة الرقمية",
                        "IC3",
                        "مقترحة لتعزيز المهارات الرقمية"
                    )}

                </div>

                ${sectionHeading(
                    "المتطلبات التأهيلية المقترحة",
                    "تصور مستقبلي لرفع جاهزية شاغلي المسمى عند توفر شاغلين"
                )}

                <div class="integrated-pathway">

                    <div class="integrated-stage current-stage">

                        <div class="integrated-stage-number">01</div>

                        <div class="integrated-stage-content">

                            <span class="integrated-stage-label">
                                الوضع الحالي للمسمى
                            </span>

                            <h3>موزع بريد</h3>

                            <p>لا يوجد شاغلون حالياً</p>

                        </div>

                    </div>

                    <div class="integrated-connector">
                        <span></span>
                        <small>التأهيل عند شغل الوظيفة</small>
                        <span></span>
                    </div>

                    <div class="integrated-stage requirements-stage">

                        <div class="integrated-stage-number">02</div>

                        <div class="integrated-stage-content">

                            <span class="integrated-stage-label">
                                المتطلبات التأهيلية المقترحة
                            </span>

                            <h3>رفع الجاهزية الأكاديمية والرقمية والمهنية</h3>

                            <div class="integrated-requirements-grid">

                                <article class="integrated-requirement">

                                    <span class="integrated-requirement-icon">01</span>

                                    <div>
                                        <span>المؤهل الأكاديمي</span>
                                        <strong>الثانوية العامة</strong>
                                        <p>
                                            اعتمادها كمؤهل مقترح لشاغلي المسمى مستقبلاً،
                                            وفق متطلبات شغل الوظيفة المعتمدة.
                                        </p>
                                    </div>

                                </article>

                                <article class="integrated-requirement">

                                    <span class="integrated-requirement-icon">02</span>

                                    <div>
                                        <span>التأهيل الرقمي</span>
                                        <strong>شهادة IC3</strong>
                                        <p>
                                            تعزيز المهارات الأساسية في استخدام الحاسب
                                            والتطبيقات الرقمية.
                                        </p>
                                    </div>

                                </article>

                                <article class="integrated-requirement">

                                    <span class="integrated-requirement-icon">03</span>

                                    <div>
                                        <span>الدرجة المالية</span>
                                        <strong>الدرجة 16</strong>
                                        <p>
                                            درجة مالية مقترحة ضمن متطلبات التأهيل،
                                            على أن يتم التحقق من اشتراطات شغل الوظيفة رسمياً.
                                        </p>
                                    </div>

                                </article>

                                <article class="integrated-requirement">

                                    <span class="integrated-requirement-icon">04</span>

                                    <div>
                                        <span>التأهيل التخصصي</span>
                                        <strong>دورات تدريبية وتأهيلية عامة</strong>
                                        <p>
                                            برامج مناسبة لطبيعة العمل، مثل تنظيم البريد
                                            والوثائق، ومهارات الاتصال، واستخدام التطبيقات الرقمية.
                                        </p>
                                    </div>

                                </article>

                            </div>

                        </div>

                    </div>

                </div>

                <div class="proposal-note">

                    <strong>ملاحظة:</strong>

                    لا يوجد شاغلون حالياً لوظيفة موزع بريد؛ لذلك فإن ما ورد أعلاه
                    يمثل تصوراً تأهيلياً مستقبلياً فقط، ولا يتضمن توزيعاً للموظفين
                    أو الدرجات المالية الحالية أو ترشيحاً للانتقال إلى مسمى وظيفي آخر.
                    وتبقى المتطلبات المقترحة خاضعة للمراجعة والاعتماد وفق الأنظمة المعمول بها.

                </div>

            `;
        }

        // منظم ملفات: مسار تأهيلي مقترح للانتقال إلى وظيفة منسق
        if (name === "منظم ملفات") {

            const fileOrganizerEmployee = {
                number: 1,
                section: "مكتب مدير الدائرة",
                department: "دائرة الموارد البشرية",
                directorate: "المديرية العامة للشؤون الإدارية والمالية",
                qualification: "الحادي عشر",
                grade: 17,
                requiredQualification: "الثانوية العامة",
                requiredGrade: 16,
                target: "منسق"
            };

            return `

                ${sectionHeading(
                    "ملخص الحالة",
                    "البيانات الأساسية لشاغل وظيفة منظم ملفات"
                )}

                <div class="proposal-grid">

                    ${infoCard(
                        "عدد الشاغلين",
                        "1",
                        "موظف واحد مشمول بالدراسة"
                    )}

                    ${infoCard(
                        "المؤهل المستهدف",
                        "الثانوية العامة",
                        "استكمال المؤهل الدراسي المطلوب"
                    )}

                    ${infoCard(
                        "الشهادة الرقمية",
                        "IC3",
                        "مقترحة لتعزيز المهارات الرقمية"
                    )}

                    ${infoCard(
                        "شرط الدرجة المالية",
                        "16",
                        "الدرجة المطلوبة للانتقال إلى الوظيفة المستهدفة"
                    )}

                </div>

                ${sectionHeading(
                    "المسار الوظيفي ومتطلبات الانتقال",
                    "المراحل والمتطلبات المقترحة للانتقال من وظيفة منظم ملفات إلى وظيفة منسق"
                )}

                <div class="integrated-pathway">

                    <div class="integrated-stage current-stage">

                        <div class="integrated-stage-number">01</div>

                        <div class="integrated-stage-content">

                            <span class="integrated-stage-label">
                                المسمى الوظيفي الحالي
                            </span>

                            <h3>منظم ملفات</h3>

                            <p>موظف واحد مشمول بالدراسة</p>

                        </div>

                    </div>

                    <div class="integrated-connector">
                        <span></span>
                        <small>التأهيل والاستيفاء</small>
                        <span></span>
                    </div>

                    <div class="integrated-stage requirements-stage">

                        <div class="integrated-stage-number">02</div>

                        <div class="integrated-stage-content">

                            <span class="integrated-stage-label">
                                متطلبات التأهيل والانتقال
                            </span>

                            <h3>استيفاء المتطلبات الأساسية والتخصصية</h3>

                            <div class="integrated-requirements-grid">

                                <article class="integrated-requirement">

                                    <span class="integrated-requirement-icon">01</span>

                                    <div>
                                        <span>المؤهل الأكاديمي</span>
                                        <strong>الثانوية العامة</strong>
                                        <p>
                                            استكمال المؤهل الدراسي من الصف الحادي عشر
                                            إلى الثانوية العامة.
                                        </p>
                                    </div>

                                </article>

                                <article class="integrated-requirement">

                                    <span class="integrated-requirement-icon">02</span>

                                    <div>
                                        <span>التأهيل الرقمي</span>
                                        <strong>شهادة IC3</strong>
                                        <p>
                                            الحصول على الشهادة لتعزيز المهارات الأساسية
                                            في استخدام الحاسب والتطبيقات الرقمية.
                                        </p>
                                    </div>

                                </article>

                                <article class="integrated-requirement">

                                    <span class="integrated-requirement-icon">03</span>

                                    <div>
                                        <span>الدرجة المالية</span>
                                        <strong>الدرجة 16</strong>
                                        <p>
                                            استيفاء شرط الدرجة المالية المطلوبة؛
                                            إذ إن الدرجة الحالية 17 ولم يبلغ الموظف الدرجة 16 بعد.
                                        </p>
                                    </div>

                                </article>

                                <article class="integrated-requirement">

                                    <span class="integrated-requirement-icon">04</span>

                                    <div>
                                        <span>التأهيل التخصصي</span>
                                        <strong>دورات مرتبطة بالمسار</strong>
                                        <p>
                                            الالتحاق بدورات تدريبية وتأهيلية مناسبة
                                            لطبيعة وظيفة منسق ومتطلباتها.
                                        </p>
                                    </div>

                                </article>

                            </div>

                        </div>

                    </div>

                    <div class="integrated-connector">
                        <span></span>
                        <small>الوظيفة المستهدفة</small>
                        <span></span>
                    </div>

                    <div class="integrated-stage target-stage">

                        <div class="integrated-stage-number">03</div>

                        <div class="integrated-stage-content">

                            <span class="integrated-stage-label">
                                الوظيفة المستهدفة مبدئياً
                            </span>

                            <div class="integrated-targets">

                                <div class="integrated-target">
                                    <span>01</span>
                                    <strong>منسق</strong>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                <div class="proposal-note">

                    <strong>تنبيه:</strong>

                    لا يعني استكمال المؤهل الدراسي والشهادة الرقمية والدورات
                    أو بلوغ الدرجة المالية الانتقال التلقائي إلى وظيفة منسق.
                    ويظل الانتقال خاضعاً لمتطلبات شغل الوظيفة المعتمدة،
                    والاحتياج الفعلي، والموافقات الإدارية.

                </div>

                ${sectionHeading(
                    "الوضع الحالي للدرجة المالية",
                    "مقارنة الدرجة الحالية للموظف بالدرجة المطلوبة للانتقال"
                )}

                <div class="grade-summary">

                    <article class="grade-box">

                        <strong>1</strong>

                        <span>موظف</span>

                        <h3>الدرجة 17</h3>

                        <p>لم يبلغ الدرجة 16 المطلوبة بعد.</p>

                        <span class="grade-status pending">
                            يحتاج استيفاء شرط الدرجة
                        </span>

                    </article>

                </div>

                ${sectionHeading(
                    "البيانات الوظيفية والتوزيع المقترح",
                    "بيانات شاغل وظيفة منظم ملفات والوظيفة المستهدفة"
                )}

                <div class="employee-table-wrapper">

                    <table class="employee-proposal-table">

                        <thead>
                            <tr>
                                <th>الموظف</th>
                                <th>القسم</th>
                                <th>الدائرة</th>
                                <th>المديرية</th>
                                <th>المؤهل الحالي</th>
                                <th>المؤهل المطلوب</th>
                                <th>الدرجة الحالية</th>
                                <th>الدرجة المطلوبة</th>
                                <th>الوظيفة المستهدفة</th>
                                <th>حالة الدرجة</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>
                                    <strong>الموظف ${fileOrganizerEmployee.number}</strong>
                                </td>
                                <td>${fileOrganizerEmployee.section}</td>
                                <td>${fileOrganizerEmployee.department}</td>
                                <td>${fileOrganizerEmployee.directorate}</td>
                                <td>${fileOrganizerEmployee.qualification}</td>
                                <td>
                                    <strong>${fileOrganizerEmployee.requiredQualification}</strong>
                                </td>
                                <td>
                                    <span class="table-grade">
                                        ${fileOrganizerEmployee.grade}
                                    </span>
                                </td>
                                <td>
                                    <strong class="table-target">
                                        ${fileOrganizerEmployee.requiredGrade}
                                    </strong>
                                </td>
                                <td>
                                    <strong class="table-target">
                                        ${fileOrganizerEmployee.target}
                                    </strong>
                                </td>
                                <td>
                                    <span class="table-status table-status-pending">
                                        بانتظار بلوغ الدرجة 16
                                    </span>
                                </td>
                            </tr>
                        </tbody>

                    </table>

                </div>

                <div class="proposal-note">

                    <strong>ملاحظة منهجية:</strong>

                    تم تحديد وظيفة منسق كمسار وظيفي مقترح لشاغل وظيفة منظم ملفات،
                    وفق التوجيه الوارد في الدراسة. ويظل الترشيح أولياً،
                    ويحتاج إلى مطابقة المؤهلات والمهام الفعلية مع الوصف الوظيفي
                    والاشتراطات المعتمدة قبل اتخاذ قرار الانتقال.

                </div>

            `;
        }

        // بقية المسميات
        return `

            ${sectionHeading(
                "ملخص الحالة",
                "البيانات الأساسية للمسمى الوظيفي"
            )}

            <div class="proposal-grid">

                ${infoCard(
                    "المسمى الوظيفي",
                    name,
                    "ضمن نطاق الدراسة الحالية"
                )}

                ${infoCard(
                    "عدد الشاغلين",
                    count,
                    "وفق بيانات الحصر"
                )}

            </div>

            ${sectionHeading("التطوير والمعالجة")}

            <div class="proposal-note">

                سيتم استكمال تحليل الاحتياج التطويري لهذا المسمى،
                وتحديد المسار المقترح ومتطلبات التأهيل بعد استكمال البيانات
                والتحقق من متطلبات الوظائف المستهدفة.

            </div>

        `;
    }

    // ==========================================
    // 12. فتح صفحة تفاصيل المسمى
    // ==========================================

    function openJobDetails(index) {

        const card = jobCards[index];

        if (!card) return;

        const name =
            card.querySelector("h3")?.textContent.trim() || "";

        let detailsContent = "";

        if (name === "مراسل") {

            detailsContent = renderMessengerDetails();

        } else if (name === "معاون خدمة") {

            detailsContent = renderServiceAssistantDetails();

        } else {

            detailsContent = renderOtherJobDetails(card);

        }

        detailsPage.innerHTML = `

            <div class="detail-topbar">

                <span>مشروع ارتقاء | المقترحات التطويرية</span>

                <button type="button" class="back-button top-back">
                    العودة إلى القائمة
                </button>

            </div>

            <div class="detail-heading">

                <h1>${name}</h1>

                <p>المقترحات التطويرية والمسارات ومتطلبات التأهيل</p>

            </div>

            <div class="proposal-content">

                ${detailsContent}

            </div>

        `;

        // زر العودة إلى الصفحة الرئيسية
        const backButton =
            detailsPage.querySelector(".back-button");

        if (backButton) {
            backButton.addEventListener(
                "click",
                closeJobDetails
            );
        }

        // حفظ حالة عناصر الصفحة قبل فتح التفاصيل
        savedElements = [];

        Array.from(document.body.children).forEach(
            function (element) {

                if (element !== mainContainer) {

                    savedElements.push({
                        element: element,
                        hidden: element.hidden
                    });

                    element.hidden = true;
                }

            }
        );

        Array.from(mainContainer.children).forEach(
            function (element) {

                if (element !== detailsPage) {

                    savedElements.push({
                        element: element,
                        hidden: element.hidden
                    });

                    element.hidden = true;
                }

            }
        );

        // إظهار صفحة التفاصيل
        detailsPage.hidden = false;

        document.body.classList.add("detail-mode");

        window.scrollTo(0, 0);
    }

    // ==========================================
    // 13. العودة إلى الصفحة الرئيسية
    // ==========================================

    function closeJobDetails() {

        detailsPage.hidden = true;

        savedElements.forEach(function (item) {

            item.element.hidden = item.hidden;

        });

        savedElements = [];

        document.body.classList.remove("detail-mode");

        window.scrollTo(0, 0);
    }

});