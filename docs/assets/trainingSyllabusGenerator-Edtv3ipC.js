import{r as e}from"./rolldown-runtime-BWaJ3C7D.js";import{l as t}from"./academy-curriculum-C3WkQR55.js";import{ot as n}from"./index-B3W9ovhd.js";var r=e({buildTrainingSyllabusDocument:()=>o,downloadTrainingSyllabus:()=>s,getSyllabusSummaryStats:()=>a});function i(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function a(){let e=0,n=0,r=0;for(let i of t)for(let t of i.levels)e+=1,n+=t.modules.length,r+=t.trainingHours||0;return{disciplineCount:t.length,levelCount:e,moduleCount:n,totalTrainingHours:r}}function o(e){let r=e===`ar`,o=a(),s=r?`rtl`:`ltr`,c=r?`ar`:`en`,l=t.map((e,t)=>{let n=r?e.titleAr:e.titleEn,a=r?e.overviewAr:e.overviewEn,o=e.levels.map(e=>{let t=r?`${e.nameAr} — ${e.academicStageAr}`:`${e.nameEn} — ${e.academicStageEn}`,n=e.modules.map(e=>{let t=r?e.titleAr:e.titleEn,n=((r?e.topicsAr:e.topicsEn)??[]).map(e=>`<li>${i(e)}</li>`).join(``),a=((r?e.learningOutcomesAr:e.learningOutcomesEn)??[]).map(e=>`<li>${i(e)}</li>`).join(``),o=(e.explanationSections??[]).map(e=>{let t=r?e.titleAr:e.titleEn,n=r?e.bodyAr:e.bodyEn,a=r?e.pitfallAr:e.pitfallEn;return`
                  <section class="teaching-section">
                    <h5>${i(t)}</h5>
                    <p>${i(n)}</p>
                    ${a?`<p class="pitfall"><strong>${r?`تنبيه تطبيقي:`:`Practice caution:`}</strong> ${i(a)}</p>`:``}
                  </section>
                `}).join(``),s=(e.workedExamples??[]).map(e=>{let t=r?e.titleAr:e.titleEn,n=r?e.scenarioAr:e.scenarioEn,a=r?e.stepsAr:e.stepsEn,o=r?e.conclusionAr:e.conclusionEn;return`
                  <section class="example-box">
                    <h5>${i(t)}</h5>
                    <p><strong>${r?`الحالة:`:`Scenario:`}</strong> ${i(n)}</p>
                    ${e.formula?`<p class="formula"><strong>${r?`العلاقة:`:`Relation:`}</strong> ${i(e.formula)}</p>`:``}
                    <ol>${a.map(e=>`<li>${i(e)}</li>`).join(``)}</ol>
                    <p><strong>${r?`الخلاصة:`:`Conclusion:`}</strong> ${i(o)}</p>
                  </section>
                `}).join(``),c=(e.codeTraining?.drills??[]).map(e=>{let t=r?e.titleAr:e.titleEn,n=r?e.scenarioAr:e.scenarioEn,a=r?e.questionAr:e.questionEn,o=r?e.optionsAr:e.optionsEn,s=r?e.explanationAr:e.explanationEn;return`
                  <section class="drill-box">
                    <h5>${i(t)}</h5>
                    <p><strong>${r?`السيناريو:`:`Scenario:`}</strong> ${i(n)}</p>
                    <p><strong>${r?`بيانات الحالة:`:`Case data:`}</strong> ${i(e.dataReadout)}</p>
                    <p><strong>${i(a)}</strong></p>
                    <ol type="A">${o.map(e=>`<li>${i(e)}</li>`).join(``)}</ol>
                    <p><strong>${r?`الإجابة الصحيحة:`:`Correct answer:`}</strong> ${i(o[e.correctIndex]??``)}</p>
                    <p><strong>${r?`التفسير:`:`Explanation:`}</strong> ${i(s)}</p>
                    <p class="code-ref"><strong>${r?`مرجع المراجعة:`:`Review reference:`}</strong> ${i(e.governingClause)}</p>
                  </section>
                `}).join(``),l=e.codeTraining?.primaryCode,u=r?e.technicalSummaryAr:e.technicalSummaryEn;return`
              <div class="module-box">
                <div class="module-header">
                  <strong>${i(t)}</strong>
                  <span>${i(e.duration)}</span>
                </div>
                ${n?`<h5>${r?`الموضوعات:`:`Topics:`}</h5><ul>${n}</ul>`:``}
                ${a?`<h5>${r?`نواتج التعلم:`:`Learning outcomes:`}</h5><ul>${a}</ul>`:``}
                ${u?`<p class="summary-text">${i(u)}</p>`:``}
                ${o?`<div class="teaching-block"><h4>${r?`الشرح العلمي والتطبيق`:`Scientific Explanation and Application`}</h4>${o}</div>`:``}
                ${s?`<div class="teaching-block"><h4>${r?`أمثلة محلولة`:`Worked Examples`}</h4>${s}</div>`:``}
                ${c?`<div class="teaching-block"><h4>${r?`التدريبات العملية واتخاذ القرار`:`Practical Decision Drills`}</h4>${l?`<p class="code-ref">${i(l)}</p>`:``}${c}</div>`:``}
              </div>
            `}).join(``);return`
          <div class="level-block">
            <div class="level-meta">
              <strong>${i(t)}</strong>
              <span>${e.trainingHours}h · ${e.experienceMonths}m exp · ${i(e.applicableCodes.join(`, `))}</span>
            </div>
            ${n}
          </div>
        `}).join(``);return`
      <section class="discipline-section">
        <h2>${t+1}. ${i(n)}</h2>
        <p class="overview">${i(a)}</p>
        <div class="meta-line">
          <span>${r?`التقنيات:`:`Techniques:`} ${i(e.keyTechniques.join(`, `))}</span>
          <span> · </span>
          <span>${r?`الاعتمادات:`:`Accreditations:`} ${i(e.globalAccreditations.join(`, `))}</span>
        </div>
        ${o}
      </section>
    `}).join(``);return{filename:`INSCO_NDT_Training_Syllabus_2026.html`,mimeType:`text/html;charset=utf-8`,content:`<!doctype html>
<html lang="${c}" dir="${s}">
<head>
  <meta charset="utf-8" />
  <title>${i(r?`منهج التعلّم الذاتي لأكاديمية إنسكو الهندسية (ASNT / ISO 9712)`:`INSCO Engineering Academy — NDT & PWHT Self-Study Syllabus`)}</title>
  <style>
    body { font-family: system-ui, -apple-system, Segoe UI, sans-serif; margin: 32px auto; max-width: 960px; padding: 0 24px; color: #0f172a; line-height: 1.55; }
    header { border-bottom: 2px solid #0891b2; padding-bottom: 16px; margin-bottom: 24px; }
    h1 { margin: 4px 0 8px; font-size: 24px; color: #0f172a; }
    h2 { margin: 20px 0 6px; font-size: 18px; color: #0e7490; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; }
    .eyebrow { font-family: monospace; font-size: 12px; color: #0891b2; font-weight: 700; }
    .stats { display: flex; flex-wrap: wrap; gap: 16px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px 16px; font-size: 13px; margin-bottom: 24px; }
    .discipline-section { margin-bottom: 28px; page-break-inside: avoid; }
    .overview { margin: 4px 0 8px; font-size: 13px; color: #334155; }
    .meta-line { font-family: monospace; font-size: 12px; color: #475569; margin-bottom: 12px; }
    .level-block { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; margin-bottom: 12px; }
    .level-meta { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; font-size: 13px; margin-bottom: 8px; color: #0f172a; }
    .module-box { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px 12px; margin-top: 8px; }
    .module-header { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; font-size: 13px; }
    .module-box h4 { margin: 12px 0 6px; color: #0e7490; font-size: 13px; }
    .module-box h5 { margin: 9px 0 4px; color: #334155; font-size: 12px; }
    .module-box p { margin: 5px 0; font-size: 12px; color: #334155; }
    .teaching-block { margin-top: 10px; padding-top: 7px; border-top: 1px solid #e2e8f0; }
    .teaching-section, .example-box, .drill-box { margin: 7px 0; padding: 8px; background: #f8fafc; border-radius: 5px; page-break-inside: avoid; }
    .teaching-section .pitfall { color: #92400e; }
    .example-box .formula, .code-ref { font-family: ui-monospace, SFMono-Regular, monospace; }
    .example-box ol, .drill-box ol { margin: 5px 0; padding-inline-start: 22px; font-size: 12px; color: #334155; }
    .summary-text { font-weight: 600; }
    ul { margin: 6px 0 0; padding-inline-start: 20px; font-size: 12px; color: #334155; }
    footer { margin-top: 32px; border-top: 1px solid #cbd5e1; padding-top: 12px; font-size: 12px; color: #64748b; font-family: monospace; }
  </style>
</head>
<body>
  <header>
    <div class="eyebrow">${i(n.docRef)} · ASNT SNT-TC-1A &amp; EN ISO 9712</div>
    <h1>${i(r?`منهج التعلّم الذاتي للفحص غير الإتلافي والمعالجة الحرارية — أكاديمية إنسكو`:`INSCO NDT, PAUT/RT & PWHT Self-Study Syllabus`)}</h1>
    <div>${i(n.name[e])} — ${i(n.contacts.email)}</div>
  </header>
  <p>${r?`للتعلّم الذاتي فقط. لا يمثل هذا المنهج تدريبًا معتمدًا أو شهادة مهنية.`:`For self-study only. This syllabus is not accredited training or a professional credential.`}</p>
  <div class="stats">
    <span><strong>${o.disciplineCount}</strong> ${r?`تخصصات هندسية`:`Engineering Disciplines`}</span>
    <span>·</span>
    <span><strong>${o.levelCount}</strong> ${r?`مستويات دراسية (Level I–III)`:`Study Levels`}</span>
    <span>·</span>
    <span><strong>${o.moduleCount}</strong> ${r?`وحدة تدريبية`:`Course Modules`}</span>
    <span>·</span>
    <span><strong>${o.totalTrainingHours}h</strong> ${r?`ساعات الدراسة التقديرية`:`Estimated Study Hours`}</span>
  </div>
  ${l}
  <footer>
    ${i(n.name[e])} · ${i(n.contacts.headOffice[e])} · Tel: ${i(n.contacts.phones[0])}
  </footer>
</body>
</html>`,stats:o}}function s(e){let t=o(e);if(typeof document<`u`&&document.body){let e=``,n=!1;if(typeof Blob<`u`&&typeof URL<`u`&&typeof URL.createObjectURL==`function`){let r=new Blob([t.content],{type:t.mimeType});e=URL.createObjectURL(r),n=!0}else e=`data:${t.mimeType},${encodeURIComponent(t.content)}`;let r=document.createElement(`a`);r.href=e,r.download=t.filename,r.rel=`noopener`,r.className=`hidden`,document.body.appendChild(r),r.click(),document.body.removeChild(r),n&&typeof URL.revokeObjectURL==`function`&&window.setTimeout(()=>{URL.revokeObjectURL(e)},1500)}return t}export{a as n,r,s as t};