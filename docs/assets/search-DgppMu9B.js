import { H as NDT_TEXTBOOKS } from "./index-CMoazI1e.js";
//#region src/data/ndeEd/sources.ts
/**
* Reading anchors used by the NDE-Ed courseware. Every URL below is a page on
* nde-ed.org (Iowa State University) or a professional-body overview page.
* Links are supporting reading: we do not copy lecture text or protected codes.
*/
var NDE_ED_SOURCES = [
	{
		id: "nde-waves",
		publisher: "nde-ed.org",
		title: "Physics — Waves",
		url: "https://www.nde-ed.org/Physics/Waves/index.xhtml",
		covers: {
			ar: "الطول الموجي والتردد والسرعة وأنواع الموجات",
			en: "Wavelength, frequency, velocity and wave types"
		}
	},
	{
		id: "nde-sound",
		publisher: "nde-ed.org",
		title: "Physics — Sound",
		url: "https://www.nde-ed.org/Physics/Sound/index.xhtml",
		covers: {
			ar: "انتشار الصوت والضغط والكثافة والمقاومة الصوتية",
			en: "Sound propagation, pressure, density and acoustic impedance"
		}
	},
	{
		id: "nde-magnetism",
		publisher: "nde-ed.org",
		title: "Physics — Magnetism",
		url: "https://www.nde-ed.org/Physics/Magnetism/index.xhtml",
		covers: {
			ar: "المجالات المغناطيسية والنفاذية ومنحنى التخلفية",
			en: "Magnetic fields, permeability and hysteresis"
		}
	},
	{
		id: "nde-xray",
		publisher: "nde-ed.org",
		title: "Physics — X-Rays",
		url: "https://www.nde-ed.org/Physics/X-Ray/index.xhtml",
		covers: {
			ar: "طبيعة الأشعة السينية والتفاعل مع المادة",
			en: "X-ray nature and interaction with matter"
		}
	},
	{
		id: "nde-capillary",
		publisher: "nde-ed.org",
		title: "Physics — Capillary Action",
		url: "https://www.nde-ed.org/Physics/CapillaryAction/index.xhtml",
		covers: {
			ar: "التوتر السطحي وزاوية التبلل وصعود السائل في الشقوق",
			en: "Surface tension, wetting angle and capillary rise in cracks"
		}
	},
	{
		id: "nde-materials",
		publisher: "nde-ed.org",
		title: "Physics — Materials and Processes",
		url: "https://www.nde-ed.org/Physics/Materials/index.xhtml",
		covers: {
			ar: "بنية المواد وخواصها وآليات التلف",
			en: "Material structure, properties and degradation"
		}
	},
	{
		id: "nde-visual-acuity",
		publisher: "nde-ed.org",
		title: "Penetrant — Visual Acuity of the Human Eye",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/Introduction/visualacuity.xhtml",
		covers: {
			ar: "حدّة الإبصار وحجم التفصيل المرئي",
			en: "Visual acuity and the smallest discernible detail"
		}
	},
	{
		id: "nde-contrast",
		publisher: "nde-ed.org",
		title: "Penetrant — Contrast Sensitivity",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/Introduction/contrastsensitivity.xhtml",
		covers: {
			ar: "حساسية التباين وحدود الرؤية",
			en: "Contrast sensitivity and visual limits"
		}
	},
	{
		id: "nde-light-response",
		publisher: "nde-ed.org",
		title: "Penetrant — The Human Eye’s Response to Light",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/Introduction/lightresponse.xhtml",
		covers: {
			ar: "تكيف العين والإضاءة المناسبة للفحص",
			en: "Eye adaptation and suitable inspection lighting"
		}
	},
	{
		id: "nde-pt-lighting",
		publisher: "nde-ed.org",
		title: "Penetrant — Quality Control of Lighting",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/QualityProcess/LightingQC.xhtml",
		covers: {
			ar: "شدة الإضاءة البيضاء والتحقق من ظروف المشاهدة",
			en: "White-light intensity and viewing-condition checks"
		}
	},
	{
		id: "asnt-vt",
		publisher: "ASNT",
		title: "Visual Testing — method overview",
		url: "https://www.asnt.org/what-is-nondestructive-testing/methods/visual-testing",
		covers: {
			ar: "نطاق الفحص البصري المباشر وغير المباشر",
			en: "Direct and remote visual inspection scope"
		}
	},
	{
		id: "nde-pt-process",
		publisher: "nde-ed.org",
		title: "Penetrant — Liquid Penetrant Inspection Process",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/Principles/liquidpi.xhtml",
		covers: {
			ar: "خطوات العملية من التجهيز إلى التطوير",
			en: "Process sequence from preparation to development"
		}
	},
	{
		id: "nde-pt-proscons",
		publisher: "nde-ed.org",
		title: "Penetrant — Advantages and Disadvantages",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/Principles/prosandcons.xhtml",
		covers: {
			ar: "حدود الطريقة والمواد التي تناسبها",
			en: "Method limits and suitable materials"
		}
	},
	{
		id: "nde-pt-penetrants",
		publisher: "nde-ed.org",
		title: "Penetrant — Penetrants",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/PTMaterials/penetrants.xhtml",
		covers: {
			ar: "تصنيف السوائل النافذة وخصائصها",
			en: "Penetrant families and properties"
		}
	},
	{
		id: "nde-pt-developers",
		publisher: "nde-ed.org",
		title: "Penetrant — Developers",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/PTMaterials/developers.xhtml",
		covers: {
			ar: "أنواع المطوّرات وآلية سحب النافذ",
			en: "Developer types and blotting action"
		}
	},
	{
		id: "nde-pt-emulsifiers",
		publisher: "nde-ed.org",
		title: "Penetrant — Emulsifiers",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/PTMaterials/emulsifiers.xhtml",
		covers: {
			ar: "المستحلبات وطريقة الإزالة المائية",
			en: "Emulsifiers and post-emulsifiable removal"
		}
	},
	{
		id: "nde-pt-temperature",
		publisher: "nde-ed.org",
		title: "Penetrant — Process Control of Temperature",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/QualityProcess/TemperatureQC.xhtml",
		covers: {
			ar: "أثر حرارة السطح والمواد على الحساسية",
			en: "Effect of surface and material temperature on sensitivity"
		}
	},
	{
		id: "nde-pt-dwell",
		publisher: "nde-ed.org",
		title: "Penetrant — Quality Control of Dwell",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/QualityProcess/DwellQC.xhtml",
		covers: {
			ar: "زمن المكوث وتأثيره على الدخول",
			en: "Dwell time and penetrant ingress"
		}
	},
	{
		id: "nde-pt-wash",
		publisher: "nde-ed.org",
		title: "Penetrant — Quality Control of Wash",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/QualityProcess/wash.xhtml",
		covers: {
			ar: "ضغط الغسل وحرارته ومنع الإفراط",
			en: "Wash pressure, temperature and over-washing"
		}
	},
	{
		id: "nde-pt-drying",
		publisher: "nde-ed.org",
		title: "Penetrant — Quality Control of Drying",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/QualityProcess/DryingQC.xhtml",
		covers: {
			ar: "تجفيف السطح قبل التطوير",
			en: "Surface drying before developer application"
		}
	},
	{
		id: "nde-pt-performance",
		publisher: "nde-ed.org",
		title: "Penetrant — System Performance Check",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/QualityProcess/PerformanceCheck.xhtml",
		covers: {
			ar: "فحص أداء النظام والمواد المرجعية",
			en: "System performance checks and reference defects"
		}
	},
	{
		id: "nde-pt-preparation",
		publisher: "nde-ed.org",
		title: "Penetrant — Preparation of Part",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/MethodsTech/preparation.xhtml",
		covers: {
			ar: "تنظيف السطح وإزالة التلوث",
			en: "Surface cleaning and contaminant removal"
		}
	},
	{
		id: "nde-pt-selection",
		publisher: "nde-ed.org",
		title: "Penetrant — Selection of a Technique",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/MethodsTech/selection.xhtml",
		covers: {
			ar: "اختيار العائلة والطريقة حسب الحالة",
			en: "Selecting a penetrant family and technique"
		}
	},
	{
		id: "nde-pt-application",
		publisher: "nde-ed.org",
		title: "Penetrant — Application and Dwell Time",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/MethodsTech/application.xhtml",
		covers: {
			ar: "تطبيق النافذ والحفاظ على السطح مبللاً",
			en: "Applying penetrant and maintaining surface wetting"
		}
	},
	{
		id: "nde-pt-removal",
		publisher: "nde-ed.org",
		title: "Penetrant — Removal Process",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/MethodsTech/removal.xhtml",
		covers: {
			ar: "إزالة النافذ الزائد دون سحب الدلالة",
			en: "Removing excess penetrant without drawing indications"
		}
	},
	{
		id: "nde-pt-defect",
		publisher: "nde-ed.org",
		title: "Penetrant — Nature of the Defect",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/InspectionVariables/defectnature.xhtml",
		covers: {
			ar: "اتجاه الشق وشكله وأثرهما على الكشف",
			en: "Defect orientation, shape and detectability"
		}
	},
	{
		id: "nde-pt-safety",
		publisher: "nde-ed.org",
		title: "Penetrant — Health and Safety Precautions",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/InspectionVariables/healthandsafety.xhtml",
		covers: {
			ar: "مخاطر المواد والتهوية ومعدات الحماية",
			en: "Material hazards, ventilation and PPE"
		}
	},
	{
		id: "nde-mt-magnetism",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — The Use of Magnetism in NDT",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/magnetismndt.xhtml",
		covers: {
			ar: "المغناطيسية وتطبيقاتها في الكشف",
			en: "Magnetism and detection applications"
		}
	},
	{
		id: "nde-mt-principles",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Basic Principles",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/Introduction/basicprinciples.xhtml",
		covers: {
			ar: "تسرب الفيض عند العيوب السطحية",
			en: "Flux leakage at surface discontinuities"
		}
	},
	{
		id: "nde-mt-particles",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Magnetic Particles",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/Equipment/Particles.xhtml",
		covers: {
			ar: "الجسيمات الجافة والرطبة والفلورية",
			en: "Dry, wet and fluorescent particles"
		}
	},
	{
		id: "nde-mt-suspension",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Suspension Liquids",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/Equipment/SuspensionLiquid.xhtml",
		covers: {
			ar: "وسط التعليق وخواصه",
			en: "Suspension liquid properties"
		}
	},
	{
		id: "nde-mt-portable",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Portable Magnetizing Equipment",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/Equipment/EquipmentPortable.xhtml",
		covers: {
			ar: "المعدات المحمولة واليوك والملفات",
			en: "Portable equipment, yokes and coils"
		}
	},
	{
		id: "nde-mt-stationary",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Stationary Equipment",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/Equipment/EquipmentStationary.xhtml",
		covers: {
			ar: "المعدات الثابتة وأنظمة المغنطة",
			en: "Stationary equipment and magnetizing systems"
		}
	},
	{
		id: "nde-mt-indicators",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Field Indicators",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/Equipment/FieldIndicators.xhtml",
		covers: {
			ar: "مؤشرات المجال والتحقق من الكفاية",
			en: "Field indicators and adequacy checks"
		}
	},
	{
		id: "nde-mt-current",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Magnetizing Current",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/TestingPractices/MagnetizingCurrent.xhtml",
		covers: {
			ar: "تيارات المغنطة والمتطلبات العملية",
			en: "Magnetizing currents and practical requirements"
		}
	},
	{
		id: "nde-mt-orientation",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Field Orientation and Flaw Detectability",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/TestingPractices/FieldOrientation.xhtml",
		covers: {
			ar: "اتجاه المجال مقابل اتجاه العيب",
			en: "Field direction relative to flaw orientation"
		}
	},
	{
		id: "nde-mt-ld",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Length to Diameter Ratio",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/TestingPractices/L-DRatio.xhtml",
		covers: {
			ar: "نسبة الطول إلى القطر وتأثيرها",
			en: "Length-to-diameter ratio effects"
		}
	},
	{
		id: "nde-mt-continuous",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Continuous and Residual Techniques",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/TestingPractices/ContinuousResidual.xhtml",
		covers: {
			ar: "المغنطة المستمرة والمتبقية",
			en: "Continuous versus residual magnetization"
		}
	},
	{
		id: "nde-mt-wet",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Wet Suspension Inspection",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/TestingPractices/WetSuspension.xhtml",
		covers: {
			ar: "الفحص بالتعليق الرطب",
			en: "Wet suspension inspection"
		}
	},
	{
		id: "nde-mt-concentration",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Particle Concentration and Condition",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/ProcessControl/ParticleConcentration.xhtml",
		covers: {
			ar: "تركيز الجسيمات وتلوث الحوض",
			en: "Particle concentration and bath contamination"
		}
	},
	{
		id: "nde-mt-indications",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Wet Indication Examples",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/Indications/WetExamples.xhtml",
		covers: {
			ar: "أمثلة دلالات رطبة وتفسيرها",
			en: "Wet indication examples and interpretation"
		}
	},
	{
		id: "nde-ut-principles",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Basic Principles",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/Introduction/description.xhtml",
		covers: {
			ar: "مبدأ النبضة والصدى ونماذج الموجات",
			en: "Pulse-echo principle and wave modes"
		}
	},
	{
		id: "nde-ut-ultrasound",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Ultrasound and Ultrasonic Testing",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/ultrasound.xhtml",
		covers: {
			ar: "الترددات والتطبيقات الصناعية",
			en: "Frequencies and industrial applications"
		}
	},
	{
		id: "nde-ut-piezo",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Piezoelectric Transducers",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/EquipmentTrans/piezotransducers.xhtml",
		covers: {
			ar: "تحويل الطاقة الكهروضغطي وتصميم المسبار",
			en: "Piezoelectric transduction and probe design"
		}
	},
	{
		id: "nde-ut-beamspread",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Transducer Beam Spread",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/EquipmentTrans/beamspread.xhtml",
		covers: {
			ar: "انتشار الحزمة والمنطقة القريبة",
			en: "Beam spread and the near field"
		}
	},
	{
		id: "nde-ut-fields",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Radiated Fields of Transducers",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/EquipmentTrans/radiatedfields.xhtml",
		covers: {
			ar: "شكل المجال الصوتي والتباعد",
			en: "Radiated field shape and divergence"
		}
	},
	{
		id: "nde-ut-couplant",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Couplant",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/EquipmentTrans/Couplant.xhtml",
		covers: {
			ar: "وسيط الاقتران ونقل الطاقة",
			en: "Couplant and energy transfer"
		}
	},
	{
		id: "nde-ut-presentation",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Data Presentation",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/EquipmentTrans/DataPres.xhtml",
		covers: {
			ar: "عرض A-Scan وB-Scan وC-Scan",
			en: "A-Scan, B-Scan and C-Scan presentation"
		}
	},
	{
		id: "nde-ut-normal",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Normal Beam Inspection",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/MeasurementTech/beaminspection.xhtml",
		covers: {
			ar: "الفحص بالحزمة العمودية وقياس السمك",
			en: "Normal beam inspection and thickness measurement"
		}
	},
	{
		id: "nde-ut-angle1",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Angle Beams I",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/MeasurementTech/anglebeam1.xhtml",
		covers: {
			ar: "الحزمة المائلة وقانون سنيل",
			en: "Angle beams and Snell’s law"
		}
	},
	{
		id: "nde-ut-angle2",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Angle Beams II",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/MeasurementTech/anglebeam2.xhtml",
		covers: {
			ar: "تحديد موقع العيب وحساب المسار",
			en: "Flaw location and path calculations"
		}
	},
	{
		id: "nde-ut-calibration",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Calibration Methods",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/CalibrationMeth/calibrationmethods.xhtml",
		covers: {
			ar: "المعايرة والكتل المرجعية",
			en: "Calibration and reference blocks"
		}
	},
	{
		id: "nde-ut-dac",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Distance Amplitude Correction (DAC)",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/CalibrationMeth/DAC_Curve.xhtml",
		covers: {
			ar: "منحنى DAC وتعويض المسافة",
			en: "DAC curve and distance compensation"
		}
	},
	{
		id: "nde-ut-formulas",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Inspection Formulas",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/ultrasonicFormula.xhtml",
		covers: {
			ar: "معادلات الطول الموجي والمنطقة القريبة والانتشار",
			en: "Wavelength, near-field and beam-spread formulas"
		}
	},
	{
		id: "nde-ut-weldments",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Weldments",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/SelectedApps/weldments.xhtml",
		covers: {
			ar: "فحص وصلات اللحام بالحزمة المائلة",
			en: "Angle-beam weld inspection"
		}
	},
	{
		id: "nde-ut-immersion",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Immersion Testing",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/immersion.xhtml",
		covers: {
			ar: "الفحص بالغمر وتعدد المسارات",
			en: "Immersion testing and multiple paths"
		}
	},
	{
		id: "nde-ut-emat",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Electromagnetic Acoustic Transducers",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/EquipmentTrans/emats.xhtml",
		covers: {
			ar: "محولات EMAT ومزاياها وحدودها",
			en: "EMAT transducers, advantages and limits"
		}
	},
	{
		id: "nde-rt-interaction",
		publisher: "nde-ed.org",
		title: "Radiography — Interaction of Radiation and Matter",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/interactionradmat.xhtml",
		covers: {
			ar: "الامتصاص والاستطارة وتوهين الفوتونات",
			en: "Absorption, scattering and photon attenuation"
		}
	},
	{
		id: "nde-rt-penetration",
		publisher: "nde-ed.org",
		title: "Radiography — Depth of Penetration",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/penetrationdepth.xhtml",
		covers: {
			ar: "قدرة الاختراق وطاقة الإشعاع",
			en: "Penetrating power and radiation energy"
		}
	},
	{
		id: "nde-rt-sources",
		publisher: "nde-ed.org",
		title: "Radiography — Radiation Sources",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/radiationsources.xhtml",
		covers: {
			ar: "مصادر أشعة إكس والنظائر المشعة",
			en: "X-ray generators and gamma isotopes"
		}
	},
	{
		id: "nde-rt-film",
		publisher: "nde-ed.org",
		title: "Radiography — Radiographic Film",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/EquipmentMaterials/radiographicfilm.xhtml",
		covers: {
			ar: "بنية الفيلم والاستجابة للتعرض",
			en: "Film structure and exposure response"
		}
	},
	{
		id: "nde-rt-contrast",
		publisher: "nde-ed.org",
		title: "Radiography — Radiographic Contrast",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/TechCalibrations/contrast.xhtml",
		covers: {
			ar: "تباين الصورة وأثره على الكشف",
			en: "Image contrast and detectability"
		}
	},
	{
		id: "nde-rt-density",
		publisher: "nde-ed.org",
		title: "Radiography — Radiographic Density",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/TechCalibrations/radiographicdensity.xhtml",
		covers: {
			ar: "كثافة الفيلم ونطاق القراءة",
			en: "Film density and readable range"
		}
	},
	{
		id: "nde-rt-curves",
		publisher: "nde-ed.org",
		title: "Radiography — Film Characteristic Curves",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/TechCalibrations/Sensitometric.xhtml",
		covers: {
			ar: "منحنيات الحساسية واختيار التعرض",
			en: "Characteristic curves and exposure selection"
		}
	},
	{
		id: "nde-rt-exposure",
		publisher: "nde-ed.org",
		title: "Radiography — Exposure Calculations",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/TechCalibrations/exposurecalculations.xhtml",
		covers: {
			ar: "حسابات التعرض والمسافة والزمن",
			en: "Exposure, distance and time calculations"
		}
	},
	{
		id: "nde-rt-quality",
		publisher: "nde-ed.org",
		title: "Radiography — Controlling Radiographic Quality",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/TechCalibrations/controllingquality.xhtml",
		covers: {
			ar: "مؤشرات جودة الصورة وضبط التقنية",
			en: "Image quality indicators and technique control"
		}
	},
	{
		id: "nde-rt-interp",
		publisher: "nde-ed.org",
		title: "Radiography — Interpretation of Welds",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/TechCalibrations/RadiographInterp.xhtml",
		covers: {
			ar: "قراءة صور اللحام وتمييز العيوب",
			en: "Reading weld radiographs and distinguishing defects"
		}
	},
	{
		id: "nde-rt-crdr",
		publisher: "nde-ed.org",
		title: "Radiography — Computed and Digital Radiography",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/TechCalibrations/CRandDR.xhtml",
		covers: {
			ar: "التصوير المحوسب والرقمي",
			en: "Computed and digital radiography"
		}
	},
	{
		id: "nde-rt-safety",
		publisher: "nde-ed.org",
		title: "NDE Engineering — Radiation Detectors",
		url: "https://www.nde-ed.org/NDEEngineering/RadiationSafety/radiation_safety_equipment/radiation_detectors.xhtml",
		covers: {
			ar: "قياس الجرعة والمعدلات وأجهزة المسح",
			en: "Dose, dose-rate and survey instruments"
		}
	},
	{
		id: "nde-et-principles",
		publisher: "nde-ed.org",
		title: "Eddy Current Testing — Basic Principles",
		url: "https://www.nde-ed.org/NDETechniques/EddyCurrent/Introduction/IntroductiontoET.xhtml",
		covers: {
			ar: "الحث الكهرومغناطيسي وتوليد التيار الدوامي وعمق الاختراق",
			en: "Electromagnetic induction, eddy current generation and depth of penetration"
		}
	},
	{
		id: "nde-et-probes",
		publisher: "nde-ed.org",
		title: "Eddy Current — Probe Mode of Operation",
		url: "https://www.nde-ed.org/NDETechniques/EddyCurrent/ProbesCoilDesign/ProbesModeOp.xhtml",
		covers: {
			ar: "المسابر المطلقة والتفاضلية وأنماط التشغيل",
			en: "Absolute and differential probes and modes of operation"
		}
	},
	{
		id: "nde-et-impedance",
		publisher: "nde-ed.org",
		title: "Eddy Current — Complex Impedance Plane",
		url: "https://www.nde-ed.org/NDETechniques/EddyCurrent/Instrumentation/impedanceplane.xhtml",
		covers: {
			ar: "المستوي الممانعي والمقاومة والمفاعلة وعرض الإشارة",
			en: "The impedance plane, resistance, reactance and signal display"
		}
	},
	{
		id: "nde-et-procedures",
		publisher: "nde-ed.org",
		title: "Eddy Current — Phase Lag and Reference Standards",
		url: "https://www.nde-ed.org/NDETechniques/EddyCurrent/Procedures/phaselag.xhtml",
		covers: {
			ar: "تأخر الطور مع العمق ومراجع المعايرة والترشيح",
			en: "Phase lag with depth, reference standards and filtering"
		}
	},
	{
		id: "nde-et-applications",
		publisher: "nde-ed.org",
		title: "Eddy Current — Surface Cracks and Tube Inspection",
		url: "https://www.nde-ed.org/NDETechniques/EddyCurrent/Applications/tubeinspection.xhtml",
		covers: {
			ar: "كشف الشروخ السطحية وفحص الأنابيب بملف داخلي",
			en: "Surface crack detection and bobbin-coil tube inspection"
		}
	},
	{
		id: "nde-et-advanced",
		publisher: "nde-ed.org",
		title: "Eddy Current — Multiple Frequency Techniques",
		url: "https://www.nde-ed.org/NDETechniques/EddyCurrent/AdvancedTechniques/multiplefreqtechniques.xhtml",
		covers: {
			ar: "الترددات المتعددة والدمج والتيار النبضي والحقل البعيد",
			en: "Multiple frequencies, mixing, pulsed eddy current and remote field"
		}
	},
	{
		id: "nde-et-formulas",
		publisher: "nde-ed.org",
		title: "Eddy Current — Inspection Formulas",
		url: "https://www.nde-ed.org/NDETechniques/EddyCurrent/ET_Tables/ECFormula.xhtml",
		covers: {
			ar: "معادلات عمق الاختراق والطور والتردد",
			en: "Depth of penetration, phase and frequency formulas"
		}
	},
	{
		id: "nde-et-standards",
		publisher: "nde-ed.org",
		title: "Eddy Current — Standards and Methods",
		url: "https://www.nde-ed.org/NDETechniques/EddyCurrent/ET_Tables/standardsmethods.xhtml",
		covers: {
			ar: "المعايير والمواصفات المرجعية لفحص ET",
			en: "Reference standards and specifications for ET"
		}
	}
];
var NDE_ED_SOURCE_MAP = Object.fromEntries(NDE_ED_SOURCES.map((source) => [source.id, source]));
//#endregion
//#region src/data/ndeEd/helpers.ts
var t = (ar, en) => ({
	ar,
	en
});
function quiz(id, questionAr, questionEn, options, answer, explanationAr, explanationEn, meta = {}) {
	return {
		id,
		question: t(questionAr, questionEn),
		options: options.map(([ar, en]) => t(ar, en)),
		answer,
		explanation: t(explanationAr, explanationEn),
		...meta
	};
}
//#endregion
//#region src/data/ndeEd/physics.ts
var GOV$5 = {
	status: "approved",
	technicalReviewerRole: "NDT Level III — cross-method physics",
	lastUpdatedAt: "2026-11-24",
	lastReviewedAt: "2026-11-24",
	changeLog: ["2026-11-24: Baseline governance metadata and prerequisiteLessonIds added by educational audit pilot. SME/Level III review required."]
};
var physicsCourse = {
	id: "nde-physics",
	disciplineId: "conventional_ndt",
	code: "PHYSICS",
	level: "foundation",
	accent: "#e2c275",
	title: t("أساسيات الفيزياء والقياس لـ NDT", "NDT Physics & Measurement Foundations"),
	subtitle: t("الموجات، المقاومة الصوتية، المغناطيسية، الإشعاع، والخاصية الشعرية", "Waves, acoustic impedance, magnetism, radiation and capillarity"),
	description: t("مقرر تأسيسي يشرح الفيزياء التي تعتمد عليها طرق الفحص الخمس. يبدأ من وصف الموجة ويصل إلى سبب عمل وسيط الاقتران ومنحنى التخلفية وقانون التوهين، مع أمثلة محلولة وتمارين قصيرة.", "A foundation course explaining the physics behind the five classical NDT methods: from wave description to couplants, hysteresis and attenuation, with worked examples and short exercises."),
	prerequisites: t("جبر أساسي ووحدات SI. لا يتطلب خبرة فحص سابقة.", "Basic algebra and SI units. No prior inspection experience."),
	outcomes: [
		t("حساب الطول الموجي والسرعة والتردد وتحويل الوحدات دون أخطاء.", "Calculate wavelength, velocity and frequency and convert units correctly."),
		t("تفسير الانعكاس عند حدود المواد باستخدام المقاومة الصوتية.", "Explain reflection at material boundaries using acoustic impedance."),
		t("ربط النفاذية والمغناطيسية المتبقية بحدود فحص MT.", "Relate permeability and retentivity to MT limits."),
		t("تطبيق قانون التوهين وطبقة النصف على التصوير الإشعاعي.", "Apply attenuation and half-value layer to radiography."),
		t("شرح دخول السائل النافذ في الشقوق بالخاصية الشعرية.", "Explain penetrant ingress into cracks by capillary action.")
	],
	lessons: [
		{
			id: "phy-waves",
			title: t("وصف الموجة والطول الموجي", "Wave description and wavelength"),
			summary: t("لماذا يحدد λ ما يمكن رؤيته، وكيف تحسبه من السرعة والتردد؟", "Why λ sets what can be seen, and how to calculate it from velocity and frequency."),
			minutes: 18,
			objectives: [
				t("تعريف التردد والدورة والطول الموجي والسعة.", "Define frequency, period, wavelength and amplitude."),
				t("تطبيق المعادلة v = f × λ مع وحدات متسقة.", "Apply v = f × λ with consistent units."),
				t("شرح المقايضة بين الدقة والاختراق عند زيادة التردد.", "Explain the resolution–penetration trade-off when frequency increases.")
			],
			sections: [
				{
					heading: t("الموجة كوصف رياضي", "A wave as a mathematical description"),
					body: t("الموجة انتقال للطاقة دون انتقال دائم للمادة. التردد f هو عدد الدورات في الثانية، والدورة T = 1/f. السعة تعبر عن شدة الاضطراب، والطول الموجي λ هو المسافة بين قمتين متتاليتين. في الأوساط الصلبة قد توجد موجة طولية وموجة قص وسطحية، ولكل نمط سرعة مختلفة.", "A wave transfers energy without permanent material transport. Frequency f is cycles per second and period T = 1/f. Amplitude describes disturbance strength; wavelength λ is the distance between successive crests. Solids can carry longitudinal, shear and surface modes, each with a different velocity.")
				},
				{
					heading: t("المعادلة الحاكمة", "The governing equation"),
					body: t("العلاقة الأساسية هي v = f × λ. السرعة تعتمد على المادة ونمط الموجة والحرارة، وليست ثابتاً عالمياً. في الفولاذ الكربوني تقارب السرعة الطولية 5920 m/s والقصية 3240 m/s. استخدم MHz مع m/s يعطي λ بالمليمتر مباشرة بعد ضرب التردد في 10^6.", "The core relation is v = f × λ. Velocity depends on material, wave mode and temperature; it is not a universal constant. Carbon steel is about 5920 m/s longitudinal and 3240 m/s shear. Using MHz with m/s gives λ in millimetres after multiplying frequency by 10^6.")
				},
				{
					heading: t("الحد العملي للكشف", "The practical detection limit"),
					body: t("لا يمكن كشف عيب أصغر بكثير من الطول الموجي بثقة. رفع التردد يقلل λ ويحسن الفصل، لكنه يزيد التوهين والتشتت في الحبيبات الخشنة ويقلل الاختراق. اختيار التردد قرار موازنة يحدده السماكة والبنية ونوع العيب، لا قاعدة واحدة.", "Flaws much smaller than the wavelength cannot be reliably detected. Raising frequency reduces λ and improves resolution, but increases attenuation and grain scattering and reduces penetration. Frequency selection balances thickness, microstructure and flaw type; there is no single rule.")
				}
			],
			workedExample: {
				prompt: t("مسبار طولي بتردد 4 MHz في فولاذ سرعته 5920 m/s. احسب λ.", "A 4 MHz longitudinal probe in steel with velocity 5920 m/s. Calculate λ."),
				solution: t("λ = v/f = 5920 / (4 × 10^6) = 1.48 × 10^-3 m = 1.48 mm. عيب 0.5 mm أصغر من λ/3؛ قد يُكشف بإشارة ضعيفة لكن الحكم يحتاج معايرة وتكرارية.", "λ = v/f = 5920 / (4 × 10^6) = 1.48 × 10^-3 m = 1.48 mm. A 0.5 mm flaw is below λ/3; it may produce a weak signal, but judgement needs calibration and repeatability.")
			},
			exercise: {
				prompt: t("احسب الطول الموجي لموجة قص بتردد 2.25 MHz في الفولاذ (3240 m/s).", "Calculate the shear wavelength at 2.25 MHz in steel (3240 m/s)."),
				hint: t("حوّل MHz إلى Hz قبل القسمة.", "Convert MHz to Hz before dividing."),
				answer: t("λ = 3240 / (2.25 × 10^6) = 1.44 mm.", "λ = 3240 / (2.25 × 10^6) = 1.44 mm.")
			},
			quiz: quiz("phy-waves-q1", "إذا تضاعف التردد مع ثبات سرعة الصوت، ماذا يحدث للطول الموجي؟", "If frequency doubles while sound velocity is constant, what happens to wavelength?", [
				["يتضاعف", "It doubles"],
				["ينخفض إلى النصف", "It halves"],
				["لا يتغير", "It stays unchanged"],
				["يصبح صفراً", "It becomes zero"]
			], 1, "من v = f × λ، عند ثبات v فإن مضاعفة f تنصف λ.", "From v = f × λ, with v constant, doubling f halves λ."),
			quizBank: [quiz("phy-waves-q2", "ما العلاقة الصحيحة بين سرعة الموجة والتردد والطول الموجي؟", "What is the correct relationship between wave velocity, frequency and wavelength?", [
				["v = f × λ", "v = f × λ"],
				["v = f / λ", "v = f / λ"],
				["λ = v × f", "λ = v × f"],
				["f = v × λ", "f = v × λ"]
			], 0, "سرعة الموجة تساوي التردد مضروباً في الطول الموجي.", "Wave velocity equals frequency multiplied by wavelength.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("phy-waves-q3", "إذا زاد التردد مع ثبات سرعة المادة، ماذا يحدث للطول الموجي؟", "If frequency increases while material velocity stays constant, what happens to wavelength?", [
				["يزداد", "It increases"],
				["يقل", "It decreases"],
				["يبقى ثابتاً", "It stays the same"],
				["يصبح صفراً دائماً", "It always becomes zero"]
			], 1, "من v=fλ، عند ثبات v وزيادة f يجب أن يقل λ.", "From v=fλ, with constant v and higher f, λ must decrease.", {
				category: "understanding",
				difficulty: "easy",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-waves",
				"nde-sound",
				"nde-materials"
			],
			prerequisiteLessonIds: [],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-waves",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — Waves.", "Supporting reading: Physics — Waves.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-sound",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — Sound.", "Supporting reading: Physics — Sound.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-materials",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — Materials and Processes.", "Supporting reading: Physics — Materials and Processes.")
				}
			],
			governance: GOV$5,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "academic",
				moduleId: "mod_c_acad_1"
			},
			textbook: {
				bookId: "book-ut",
				pageNumber: 1
			},
			labId: "ut_lab"
		},
		{
			id: "phy-impedance",
			title: t("المقاومة الصوتية والانعكاس", "Acoustic impedance and reflection"),
			summary: t("لماذا يعكس الهواء معظم الصوت، ولماذا نحتاج وسيط اقتران؟", "Why air reflects most sound, and why a couplant is needed."),
			minutes: 20,
			objectives: [
				t("حساب المقاومة الصوتية Z = ρv.", "Calculate acoustic impedance Z = ρv."),
				t("تقدير معامل الانعكاس عند حد بين مادتين.", "Estimate the reflection coefficient at a material boundary."),
				t("شرح دور وسيط الاقتران ومخاطر الفجوة الهوائية.", "Explain the role of couplant and the risk of an air gap.")
			],
			sections: [
				{
					heading: t("المقاومة الصوتية", "Acoustic impedance"),
					body: t("المقاومة الصوتية Z = ρ × v، حيث ρ الكثافة وv سرعة الصوت. تقاس بوحدة Rayl (Pa·s/m). الفولاذ نحو 46 MRayl، الماء نحو 1.5 MRayl، والهواء نحو 0.0004 MRayl. اختلاف Z بين وسطين يحدد مقدار الطاقة المنعكسة والمنتظمة.", "Acoustic impedance Z = ρ × v, where ρ is density and v sound velocity, measured in Rayl (Pa·s/m). Steel is about 46 MRayl, water about 1.5 MRayl and air about 0.0004 MRayl. The impedance mismatch sets how much energy is reflected and transmitted.")
				},
				{
					heading: t("معامل الانعكاس", "Reflection coefficient"),
					body: t("عند سقوط عمودي، نسبة الطاقة المنعكسة R = ((Z2 − Z1)/(Z2 + Z1))^2. الفولاذ/الهواء يعكس تقريباً كل الطاقة، لذلك لا ينتقل الصوت دون وسيط. الفولاذ/الماء يعكس جزءاً كبيراً لكنه يسمح بمرور كافٍ للفحص. الحزمة المائلة تضيف تحويل النمط وزوايا حرجة.", "For normal incidence the reflected energy fraction is R = ((Z2 − Z1)/(Z2 + Z1))^2. Steel/air reflects nearly all energy, so sound does not enter without a couplant. Steel/water still reflects strongly but transmits enough for inspection. Angle beams add mode conversion and critical angles.")
				},
				{
					heading: t("التوهين والتشتت", "Attenuation and scattering"),
					body: t("تقل السعة مع المسافة بسبب الامتصاص والتشتت. الحبيبات الخشنة والمسامية والصدأ تخفض الإشارة وتزيد الضوضاء. لا تفسر انخفاض الإشارة كعيب قبل التحقق من الاقتران والسطح والمسافة والتردد.", "Amplitude falls with distance through absorption and scattering. Coarse grains, porosity and scale reduce signal and raise noise. Do not interpret a low signal as a flaw before checking coupling, surface, path length and frequency.")
				}
			],
			workedExample: {
				prompt: t("احسب R للطاقة عند حد فولاذ (Z=46 MRayl) وماء (Z=1.5 MRayl).", "Calculate the energy reflection R at steel (46 MRayl) to water (1.5 MRayl)."),
				solution: t("R = ((46 − 1.5)/(46 + 1.5))^2 = (44.5/47.5)^2 ≈ 0.878، أي نحو 88% انعكاس و12% انتقال. يوضح ذلك أهمية الاقتران وزاوية السقوط.", "R = ((46 − 1.5)/(46 + 1.5))^2 = (44.5/47.5)^2 ≈ 0.878, about 88% reflected and 12% transmitted. This shows why coupling and incidence angle matter.")
			},
			exercise: {
				prompt: t("احسب R عند حد ألومنيوم (Z=17 MRayl) وماء (1.5 MRayl).", "Calculate R at aluminium (17 MRayl) to water (1.5 MRayl)."),
				hint: t("استخدم نفس النسبة المربعة، ولا تخلط بين R ونسبة السعة.", "Use the same squared ratio; do not confuse R with amplitude ratio."),
				answer: t("R = ((17 − 1.5)/(17 + 1.5))^2 = (15.5/18.5)^2 ≈ 0.702، نحو 70%.", "R = ((17 − 1.5)/(17 + 1.5))^2 = (15.5/18.5)^2 ≈ 0.702, about 70%.")
			},
			quiz: quiz("phy-impedance-q1", "ما الوظيفة الأساسية لوسيط الاقتران في UT؟", "What is the main function of a couplant in UT?", [
				["زيادة سرعة الصوت في المعدن", "Increase sound velocity in the metal"],
				["إزالة الفجوة الهوائية ونقل الطاقة إلى العينة", "Remove the air gap and transmit energy into the part"],
				["تغيير تردد المسبار", "Change the probe frequency"],
				["منع الانعكاس من العيب", "Prevent reflection from flaws"]
			], 1, "الفجوة الهوائية تعكس معظم الطاقة؛ الوسيط يملأها ويحسن الانتقال.", "An air gap reflects most energy; couplant fills it and improves transmission."),
			quizBank: [quiz("phy-impedance-q2", "ما العاملان الأساسيان في حساب المقاومة الصوتية؟", "What two factors determine acoustic impedance?", [
				["الكثافة وسرعة الصوت", "Density and sound velocity"],
				["التردد والسعة", "Frequency and amplitude"],
				["الحرارة واللون", "Temperature and color"],
				["الجهد والتيار", "Voltage and current"]
			], 0, "المقاومة الصوتية Z = ρ × v.", "Acoustic impedance Z = ρ × v.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("phy-impedance-q3", "عند حدود بين مادتين متشابهتين جداً في المقاومة الصوتية، ماذا تتوقع للانعكاس؟", "At a boundary between materials with very similar acoustic impedance, what happens to reflection?", [
				["انعكاس كبير جداً", "Very high reflection"],
				["انعكاس قليل وانتقال أكبر", "Low reflection and more transmission"],
				["لا يوجد انتقال", "No transmission"],
				["تتضاعف السرعة دائماً", "Velocity always doubles"]
			], 1, "كلما قل فرق المقاومة الصوتية قلت الطاقة المنعكسة وزادت المنقولة.", "Smaller impedance mismatch means less reflected energy and more transmission.", {
				category: "understanding",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-sound",
				"nde-ut-couplant",
				"nde-ut-principles"
			],
			prerequisiteLessonIds: ["phy-waves"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-sound",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — Sound.", "Supporting reading: Physics — Sound.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-ut-couplant",
					verified: true,
					note: t("مرجع قراءة داعم: Ultrasonic — Couplant.", "Supporting reading: Ultrasonic — Couplant.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-ut-principles",
					verified: true,
					note: t("مرجع قراءة داعم: Ultrasonic — Basic Principles.", "Supporting reading: Ultrasonic — Basic Principles.")
				}
			],
			governance: GOV$5,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "academic",
				moduleId: "mod_c_acad_1"
			},
			textbook: {
				bookId: "book-ut",
				pageNumber: 2
			}
		},
		{
			id: "phy-magnetism",
			title: t("المغناطيسية ومنحنى التخلفية", "Magnetism and the hysteresis loop"),
			summary: t("النفاذية والقوة القسرية والمغناطيسية المتبقية: حدود MT.", "Permeability, coercivity and retentivity: the limits of MT."),
			minutes: 20,
			objectives: [
				t("شرح النطاقات المغناطيسية ودور النفاذية.", "Explain magnetic domains and the role of permeability."),
				t("قراءة B-H loop وتحديد Hc وBr.", "Read a B-H loop and identify Hc and Br."),
				t("تحديد المواد التي يمكن فحصها بـ MT.", "Identify materials that can be examined by MT.")
			],
			sections: [
				{
					heading: t("النطاقات والنفاذية", "Domains and permeability"),
					body: t("في المواد الفيرومغناطيسية تترتب النطاقات في اتجاهات متعاكسة عند غياب المجال. تطبيق مجال خارجي يعيد ترتيبها فيكبر الفيض B. النفاذية μ = B/H، والنسبية μr = μ/μ0. الحديد والفولاذ والنيكل والكوبالت فيرومغناطيسية؛ الألومنيوم والنحاس والفولاذ الأوستنيتي ليست كذلك.", "In ferromagnetic materials, domains point in opposing directions with no applied field. An external field reorients them and increases flux B. Permeability μ = B/H and relative permeability μr = μ/μ0. Iron, steel, nickel and cobalt are ferromagnetic; aluminium, copper and austenitic stainless steel are not.")
				},
				{
					heading: t("التخلفية والقوة القسرية", "Hysteresis and coercivity"),
					body: t("عند إزالة المجال يبقى فيض متبقٍ Br، ويحتاج عكس المجال إلى Hc لإرجاع B إلى الصفر. هذه الخاصية تمكن MT من كشف العيوب، لكنها تعني أيضاً أن القطعة قد تبقى ممغنطة وتحتاج إزالة مغنطة. الحرارة فوق كوري تفقد المادة سلوكها المغناطيسي.", "When the field is removed a residual flux Br remains, and a reverse field Hc is needed to return B to zero. This enables MT flaw detection but also leaves parts magnetized and requiring demagnetization. Above the Curie temperature the material loses ferromagnetic behaviour.")
				},
				{
					heading: t("حدود الكشف", "Detection limits"),
					body: t("MT يكشف العيوب السطحية والقريبة من السطح في المواد الفيرومغناطيسية فقط. عمق الكشف يعتمد على نوع التيار وشدة المجال وهندسة الجزء. المجال يجب أن يكون قريباً من عمودي على العيب؛ لذلك تُستخدم اتجاهات مغنطة متعددة.", "MT detects surface and near-surface flaws in ferromagnetic materials only. Depth depends on current type, field strength and part geometry. The field should be roughly perpendicular to the flaw, so multiple magnetization directions are used.")
				}
			],
			workedExample: {
				prompt: t("إذا كان B=1.2 T عند H=2000 A/m، احسب μr (μ0=4π×10^-7).", "If B = 1.2 T at H = 2000 A/m, calculate μr (μ0 = 4π×10^-7)."),
				solution: t("μ = B/H = 1.2/2000 = 6×10^-4 H/m. μr = μ/μ0 = 6×10^-4/(1.257×10^-6) ≈ 477.", "μ = B/H = 1.2/2000 = 6×10^-4 H/m. μr = μ/μ0 = 6×10^-4/(1.257×10^-6) ≈ 477.")
			},
			exercise: {
				prompt: t("عند B=1.5 T وH=4000 A/m، احسب μr.", "At B = 1.5 T and H = 4000 A/m, calculate μr."),
				hint: t("μ = B/H ثم اقسم على μ0.", "Compute μ = B/H, then divide by μ0."),
				answer: t("μ = 3.75×10^-4، وμr ≈ 298.", "μ = 3.75×10^-4, so μr ≈ 298.")
			},
			quiz: quiz("phy-magnetism-q1", "أي مادة يمكن فحصها بطريقة الجسيمات المغناطيسية؟", "Which material can be examined by magnetic particle testing?", [
				["فولاذ كربوني فيرومغناطيسي", "Ferromagnetic carbon steel"],
				["ألومنيوم غير مغناطيسي", "Non-magnetic aluminium"],
				["فولاذ أوستنيتي", "Austenitic stainless steel"],
				["نحاس نقي", "Pure copper"]
			], 0, "MT يحتاج مادة فيرومغناطيسية؛ الفولاذ الكربوني كذلك، بخلاف الألومنيوم والنحاس والأوستنيتي.", "MT requires a ferromagnetic material. Carbon steel qualifies; aluminium, copper and austenitic stainless do not."),
			quizBank: [quiz("phy-magnetism-q2", "ما المقصود بالنفاذية المغناطيسية للمادة؟", "What does magnetic permeability describe?", [
				["قدرة المادة على دعم تكوّن المجال المغناطيسي", "A material's ability to support magnetic field formation"],
				["سرعة الصوت في المادة", "Sound velocity in the material"],
				["كثافة المادة فقط", "Only material density"],
				["لون سطح المادة", "Material surface color"]
			], 0, "النفاذية تصف استجابة المادة للمجال المغناطيسي.", "Permeability describes how a material responds to a magnetic field.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("phy-magnetism-q3", "لماذا قد لا يكتشف فحص MT عيباً موازياً تماماً لخطوط الفيض؟", "Why might MT miss a flaw parallel to magnetic flux lines?", [
				["لأن العيب يصبح أكبر", "Because the flaw becomes larger"],
				["لأن تسرب الفيض يكون ضعيفاً أو معدوماً", "Because flux leakage is weak or absent"],
				["لأن الجسيمات تتبخر", "Because particles evaporate"],
				["لأن المجال لا يدخل الفولاذ", "Because field cannot enter steel"]
			], 1, "كشف MT يعتمد على تسرب الفيض عند انقطاع مكوّن مناسب لاتجاه المجال.", "MT detection depends on flux leakage when the discontinuity interrupts the field appropriately.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-magnetism",
				"nde-mt-magnetism",
				"nde-mt-principles"
			],
			prerequisiteLessonIds: ["phy-waves"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-magnetism",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — Magnetism.", "Supporting reading: Physics — Magnetism.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-magnetism",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — The Use of Magnetism in NDT.", "Supporting reading: Magnetic Particle — The Use of Magnetism in NDT.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-principles",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Basic Principles.", "Supporting reading: Magnetic Particle — Basic Principles.")
				}
			],
			governance: GOV$5,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "academic",
				moduleId: "mod_c_acad_2"
			},
			textbook: {
				bookId: "book-mt",
				pageNumber: 1
			},
			labId: "pt_mt_darkroom"
		},
		{
			id: "phy-radiation",
			title: t("الإشعاع والتوهين وطبقة النصف", "Radiation, attenuation and half-value layer"),
			summary: t("كيف يخترق الإشعاع المادة، وكيف نحسب التعرض والمسافة؟", "How radiation penetrates matter, and how exposure and distance are calculated."),
			minutes: 22,
			objectives: [
				t("شرح التفاعلات الرئيسية للفوتونات مع المادة.", "Explain the main photon interactions with matter."),
				t("تطبيق I = I0 e^(−μx) وHVL.", "Apply I = I0 e^(−μx) and HVL."),
				t("تفسير قانون التربيع العكسي في الحماية الإشعاعية.", "Interpret the inverse-square law in radiation protection.")
			],
			sections: [
				{
					heading: t("المصادر والتفاعل", "Sources and interaction"),
					body: t("ينتج التصوير الإشعاعي فوتونات عالية الطاقة من أنبوب أشعة إكس أو نظير مشع مثل Ir-192 أو Co-60 أو Se-75. عند المرور في المادة تحدث ثلاثة تفاعلات رئيسية: الامتصاص الكهروضوئي، واستطارة كومبتون، وإنتاج الأزواج عند الطاقات العالية. اختلاف التوهين يخلق تباين الصورة.", "Industrial radiography uses high-energy photons from an X-ray tube or a radioisotope such as Ir-192, Co-60 or Se-75. Three interactions dominate: photoelectric absorption, Compton scattering and pair production at high energy. Differences in attenuation create image contrast.")
				},
				{
					heading: t("قانون التوهين", "Attenuation law"),
					body: t("I = I0 × e^(−μx) لشعاع أحادي الطاقة، حيث μ معامل التوهين الخطي وx السمك. طبقة النصف HVL = ln2/μ، وطبقة العشر TVL = ln10/μ. كل HVL تقلل الشدة إلى النصف، وكل TVL إلى العُشر. المعاملات تعتمد على المادة والطاقة.", "I = I0 × e^(−μx) for monoenergetic radiation, where μ is the linear attenuation coefficient and x is thickness. Half-value layer HVL = ln2/μ and tenth-value layer TVL = ln10/μ. Each HVL halves intensity; each TVL reduces it to one tenth. Coefficients depend on material and energy.")
				},
				{
					heading: t("المسافة والسلامة", "Distance and safety"),
					body: t("تقل شدة الإشعاع مع مربع المسافة وفق 1/r². مضاعفة المسافة تقلل المعدل إلى الربع. تستخدم أجهزة قياس المعدل والجرعة للتحقق من حدود منطقة العمل، ويجب تطبيق إجراءات المصدر المغلقة والتصاريح والمراقبة قبل أي تعرض.", "Radiation intensity follows the inverse-square law 1/r². Doubling distance reduces the rate to one quarter. Survey and personal dosimeters verify work-area limits; sealed-source procedures, permits and monitoring are required before any exposure.")
				}
			],
			workedExample: {
				prompt: t("إذا كانت HVL = 8 mm، فما نسبة الشدة بعد 24 mm؟", "If HVL = 8 mm, what intensity fraction remains after 24 mm?"),
				solution: t("عدد طبقات النصف = 24/8 = 3، فتبقى (1/2)^3 = 1/8 من الشدة الأصلية.", "The number of half-value layers is 24/8 = 3, leaving (1/2)^3 = 1/8 of the original intensity.")
			},
			exercise: {
				prompt: t("بنفس HVL، ما نسبة الشدة بعد 32 mm؟", "With the same HVL, what fraction remains after 32 mm?"),
				hint: t("اقسم السمك على HVL ثم ارفع 1/2 للأس.", "Divide thickness by HVL, then raise 1/2 to that power."),
				answer: t("32/8 = 4 طبقات، والنسبة (1/2)^4 = 1/16.", "32/8 = 4 layers, so the fraction is (1/2)^4 = 1/16.")
			},
			quiz: quiz("phy-radiation-q1", "ماذا يحدث لمعدل الجرعة إذا تضاعفت المسافة من المصدر؟", "What happens to dose rate if distance from the source doubles?", [
				["يتضاعف", "It doubles"],
				["ينخفض إلى النصف", "It halves"],
				["ينخفض إلى الربع", "It drops to one quarter"],
				["لا يتغير", "It is unchanged"]
			], 2, "قانون التربيع العكسي: المعدل يتناسب مع 1/r²، ومضاعفة r تعطي الربع.", "Inverse-square law: rate is proportional to 1/r², so doubling r gives one quarter."),
			quizBank: [quiz("phy-radiation-q2", "أي خاصية تجعل الأشعة المؤينة مفيدة في RT وخطيرة في نفس الوقت؟", "Which property makes ionizing radiation useful in RT but also hazardous?", [
				["قدرتها على اختراق المادة والتفاعل معها", "Its ability to penetrate and interact with matter"],
				["لونها المرئي", "Its visible color"],
				["انعدام طاقتها", "Its lack of energy"],
				["عدم تأثرها بالمسافة", "It is unaffected by distance"]
			], 0, "نفس القدرة على الاختراق والتفاعل تمكّن التصوير لكنها تتطلب تحكماً إشعاعياً.", "The same penetration/interaction enables imaging but requires radiation control.", {
				category: "understanding",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("phy-radiation-q3", "ما المبدأ الأساسي للحماية من الإشعاع؟", "What is a basic principle of radiation protection?", [
				["الزمن والمسافة والحماية", "Time, distance and shielding"],
				["السرعة والضغط والحرارة", "Speed, pressure and temperature"],
				["اللون والشكل والملمس", "Color, shape and texture"],
				["التردد والطور والسعة", "Frequency, phase and amplitude"]
			], 0, "تقليل الزمن، زيادة المسافة، واستخدام الحماية تقلل الجرعة.", "Reducing time, increasing distance, and using shielding reduce dose.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-xray",
				"nde-rt-interaction",
				"nde-rt-penetration",
				"nde-rt-safety"
			],
			prerequisiteLessonIds: ["phy-waves"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-xray",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — X-Rays.", "Supporting reading: Physics — X-Rays.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-interaction",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Interaction of Radiation and Matter.", "Supporting reading: Radiography — Interaction of Radiation and Matter.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-penetration",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Depth of Penetration.", "Supporting reading: Radiography — Depth of Penetration.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-safety",
					verified: true,
					note: t("مرجع قراءة داعم: NDE Engineering — Radiation Detectors.", "Supporting reading: NDE Engineering — Radiation Detectors.")
				}
			],
			governance: GOV$5,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "academic",
				moduleId: "mod_c_acad_2"
			},
			textbook: {
				bookId: "book-rt",
				pageNumber: 1
			},
			labId: "rt_illuminator"
		},
		{
			id: "phy-capillary",
			title: t("الخاصية الشعرية وفحص السوائل النافذة", "Capillary action and penetrant testing"),
			summary: t("التوتر السطحي وزاوية التبلل يفسران دخول النافذ في الشق.", "Surface tension and contact angle explain penetrant ingress into cracks."),
			minutes: 18,
			objectives: [
				t("ربط التوتر السطحي وزاوية التبلل بدخول السائل.", "Relate surface tension and contact angle to liquid ingress."),
				t("تقدير ضغط الخاصية الشعرية لنصف قطر شق.", "Estimate capillary pressure for a crack radius."),
				t("شرح أثر التنظيف وجودة السطح على الحساسية.", "Explain how cleaning and surface quality affect sensitivity.")
			],
			sections: [
				{
					heading: t("التوتر السطحي والتبلل", "Surface tension and wetting"),
					body: t("تتماسك جزيئات السائل بقوى تجعل سطحه يشبه غشاءً مشدوداً. عندما تكون قوى التلاصق مع الصلادة أكبر من التماسك، تقل زاوية التبلل θ عن 90° ويُبلل السطح. النفاذ الجيد يحتاج توتراً سطحياً منخفضاً وزاوية تبلل صغيرة ونظافة سطح.", "Liquid molecules cohere, making the surface behave like a stretched membrane. When adhesion to the solid exceeds cohesion, the contact angle θ falls below 90° and the surface wets. Good penetrants need low surface tension, a small contact angle and a clean surface.")
				},
				{
					heading: t("ضغط الخاصية الشعرية", "Capillary pressure"),
					body: t("فرق الضغط الدافع تقريباً Δp = 2γ cosθ / r، حيث γ التوتر السطحي وr نصف قطر الفتحة. كلما صغر r زاد الضغط الدافع، لكن الشقوق الضيقة جداً والمغلقة قد تمنع الدخول أو التنظيف. الشقوق المفتوحة للسطح فقط هي ما يكشفه PT.", "The driving pressure is approximately Δp = 2γ cosθ / r, where γ is surface tension and r the opening radius. Smaller r gives higher driving pressure, but very tight or blocked cracks may prevent ingress or cleaning. PT only detects discontinuities open to the surface.")
				},
				{
					heading: t("من الفيزياء إلى الإجراء", "From physics to procedure"),
					body: t("تطبيق النافذ وزمن المكوث وإزالة الزائد والتجفيف والتطوير كلها خطوات تحافظ على السائل داخل الشق. الغسل المفرط أو التجفيف القوي يسحبان النافذ من العيب ويسببان نتائج كاذبة. المطوّر يعمل كضغط عكسي يسحب النافذ إلى السطح.", "Penetrant application, dwell, excess removal, drying and development all preserve liquid inside the crack. Over-washing or aggressive drying draws penetrant out and causes false results. Developer acts as a blotter, drawing penetrant back to the surface.")
				}
			],
			workedExample: {
				prompt: t("لشق نصف قطره 0.02 mm، γ=0.03 N/m، θ=0°. احسب Δp.", "For a crack radius of 0.02 mm, γ = 0.03 N/m and θ = 0°, calculate Δp."),
				solution: t("r = 2×10^-5 m. Δp = 2×0.03×1/(2×10^-5) = 3000 Pa، أي نحو 3 kPa. قيم صغيرة لكنها كافية لسائل منخفض التوتر السطحي في فتحة شعرية.", "r = 2×10^-5 m. Δp = 2×0.03×1/(2×10^-5) = 3000 Pa, about 3 kPa. Small, but sufficient for a low-surface-tension liquid in a capillary opening.")
			},
			exercise: {
				prompt: t("بنفس γ وθ، احسب Δp لنصف قطر 0.05 mm.", "With the same γ and θ, calculate Δp for a 0.05 mm radius."),
				hint: t("r = 5×10^-5 m.", "r = 5×10^-5 m."),
				answer: t("Δp = 2×0.03/(5×10^-5) = 1200 Pa، أي 1.2 kPa.", "Δp = 2×0.03/(5×10^-5) = 1200 Pa, or 1.2 kPa.")
			},
			quiz: quiz("phy-capillary-q1", "أي عيب لا يمكن لفحص السوائل النافذة كشفه؟", "Which flaw cannot be detected by liquid penetrant testing?", [
				["شرخ سطحي مفتوح", "An open surface crack"],
				["مسامية سطحية", "Surface porosity"],
				["عيب داخلي مغلق تماماً", "A fully closed internal flaw"],
				["نقص انصهار سطحي", "Surface lack of fusion"]
			], 2, "PT يعتمد على دخول السائل من السطح؛ العيب الداخلي المغلق لا يصل إليه النافذ.", "PT relies on surface entry; penetrant cannot reach a fully enclosed internal flaw."),
			quizBank: [quiz("phy-capillary-q2", "ما الشرط الأساسي لكي يعمل فحص السائل النافذ؟", "What is a basic condition for penetrant testing to work?", [
				["عيب مفتوح على السطح", "A surface-breaking discontinuity"],
				["عيب عميق تحت السطح فقط", "Only a deep subsurface flaw"],
				["مادة غير موصلة دائماً", "Always non-conductive material"],
				["مجال مغناطيسي قوي", "A strong magnetic field"]
			], 0, "PT يعتمد على دخول السائل إلى عيب مفتوح للسطح.", "PT relies on liquid entering a surface-breaking discontinuity.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("phy-capillary-q3", "كيف تؤثر نظافة السطح على فحص PT؟", "How does surface cleanliness affect PT?", [
				["لا تؤثر", "It has no effect"],
				["الأوساخ قد تمنع دخول النافذ أو تسبب دلالات مضللة", "Contamination can block penetrant entry or cause misleading indications"],
				["تزيد حساسية الفحص دائماً", "It always increases sensitivity"],
				["تلغي الحاجة للمظهر", "It removes the need for developer"]
			], 1, "التنظيف شرط أساسي قبل تطبيق النافذ.", "Cleaning is essential before penetrant application.", {
				category: "application",
				difficulty: "easy",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-capillary",
				"nde-pt-process",
				"nde-pt-penetrants"
			],
			prerequisiteLessonIds: ["phy-waves"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-capillary",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — Capillary Action.", "Supporting reading: Physics — Capillary Action.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-process",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Liquid Penetrant Inspection Process.", "Supporting reading: Penetrant — Liquid Penetrant Inspection Process.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-penetrants",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Penetrants.", "Supporting reading: Penetrant — Penetrants.")
				}
			],
			governance: GOV$5,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "academic",
				moduleId: "mod_c_acad_2"
			},
			textbook: {
				bookId: "book-pt",
				pageNumber: 1
			},
			labId: "pt_mt_darkroom"
		}
	],
	standards: [
		"ASME Sec V Art. 4/6/7/9",
		"ASTM E1316",
		"ISO 9712 principles"
	],
	sourceLanding: "https://www.nde-ed.org/Physics/index.xhtml",
	limits: t("هذا مقرر فيزياء تطبيقية، وليس بديلاً عن منهج Level I/II أو تدريب معملي. الأمثلة تعليمية ولا تحدد حدود قبول أو جرعات أو إجراءات موقع.", "This is applied-physics courseware, not a Level I/II syllabus or laboratory training. Examples are educational and do not define acceptance limits, doses or site procedures.")
};
//#endregion
//#region src/data/ndeEd/vt.ts
var GOV$4 = {
	status: "approved",
	technicalReviewerRole: "VT Level III",
	lastUpdatedAt: "2026-11-24",
	lastReviewedAt: "2026-11-24",
	changeLog: ["2026-11-24: Baseline governance metadata and prerequisiteLessonIds added by educational audit pilot. SME/Level III review required."]
};
var vtCourse = {
	id: "nde-vt",
	disciplineId: "conventional_ndt",
	code: "VT",
	level: "foundation",
	accent: "#38bdf8",
	title: t("الفحص البصري الهندسي (VT)", "Engineering Visual Testing (VT)"),
	subtitle: t("الإبصار، التباين، هندسة الوصلة، الإضاءة، والتوثيق", "Vision, contrast, weld geometry, lighting and records"),
	description: t("مقرر عملي في الفحص البصري: كيف ترى التفصيل، وكيف تقيس هندسة الوصلة، وكيف توثق النتيجة. ملاحظة إسناد: موقع nde-ed.org لا يضم وحدة VT منفصلة؛ استُخدمت صفحاته عن حدّة الإبصار والتباين والإضاءة، وأُكملت هندسة الوصلات من المنهج الأصلي لإنسكو.", "A practical visual testing course: how detail is seen, how weld geometry is measured and how results are recorded. Attribution note: nde-ed.org has no separate VT technique module; its visual-acuity, contrast and lighting pages are used, with weld geometry from INSCO’s own curriculum."),
	prerequisites: t("أساسيات القياس والوحدات. يُفضل مراجعة درس هندسة الوصلة في الكتب الدراسية.", "Measurement and units basics. Reviewing the weld-geometry textbook page is recommended."),
	outcomes: [
		t("شرح أثر حدّة الإبصار والتباين والإضاءة على القدرة على الكشف.", "Explain how visual acuity, contrast and lighting affect detection."),
		t("قياس هندسة الوصلة وتحديد مواضع القياس.", "Measure weld geometry and locate measurement points."),
		t("اختيار ظروف مشاهدة مناسبة وتوثيقها.", "Select and document suitable viewing conditions."),
		t("تسجيل دلالة بصرية مع الموقع والمقاس والمرجع.", "Record a visual indication with location, size and reference.")
	],
	lessons: [
		{
			id: "vt-perception",
			title: t("الإبصار: الحدّة والتباين والتكيف", "Vision: acuity, contrast and adaptation"),
			summary: t("العين أداة قياس؛ ما حدودها وكيف نضبطها؟", "The eye is a measurement instrument: what are its limits and how are they controlled?"),
			minutes: 18,
			objectives: [
				t("التمييز بين حدّة الإبصار وحساسية التباين.", "Distinguish visual acuity from contrast sensitivity."),
				t("شرح أثر الإضاءة والتكيف على الكشف.", "Explain the effect of lighting and adaptation on detection."),
				t("تحديد فحص الرؤية المطلوب قبل العمل.", "Identify the vision check required before work.")
			],
			sections: [
				{
					heading: t("حدّة الإبصار", "Visual acuity"),
					body: t("حدّة الإبصار هي قدرة العين على تمييز تفصيل صغير عند مسافة معينة. تُقاس غالباً بلوحات مثل Snellen أو Jaeger، وتُحدد متطلباتها في نظام التأهيل والكود. الحدّة الجيدة لا تعني بالضرورة رؤية عيب منخفض التباين؛ فالتفصيل الصغير يحتاج تبايناً كافياً.", "Visual acuity is the eye’s ability to resolve small detail at a given distance, commonly tested with Snellen or Jaeger charts and specified by the qualification scheme and code. Good acuity does not guarantee seeing a low-contrast flaw; small detail also needs sufficient contrast.")
				},
				{
					heading: t("حساسية التباين والتكيف", "Contrast sensitivity and adaptation"),
					body: t("يحدد التباين بين العيب والخلفية إمكانية رؤيته. الانتقال من ضوء ساطع إلى منطقة مظلمة يحتاج وقت تكيف، والعكس كذلك. الإبهار والانعكاسات تخفضان التباين الفعلي. لذلك تُضبط الإضاءة وتُمنع المصادر المباشرة في مجال الرؤية، ولا يُسمح بالفحص أثناء التكيف غير المكتمل.", "The contrast between flaw and background determines visibility. Moving from bright light to a dark area requires adaptation time, and vice versa. Glare and reflections reduce effective contrast. Lighting is therefore controlled and direct sources are kept out of the field of view; inspection during incomplete adaptation is not acceptable.")
				},
				{
					heading: t("حدود العين", "Limits of the eye"),
					body: t("لا يمكن للعين قياس أبعاد دقيقة دون أداة، ولا تمييز عيب تحت طبقة طلاء أو داخل معدن. بعض العيوب الخطية تُرى بزاوية أفضل من الأخرى. استخدم عدسة أو مقياساً مناسباً ووثّق التكبير ومسافة المشاهدة بدلاً من الاعتماد على الانطباع.", "The eye cannot measure dimensions precisely without a tool, nor see a flaw beneath coating or inside metal. Some linear flaws are seen better from one angle. Use an appropriate lens or gauge and record magnification and viewing distance rather than relying on impression.")
				}
			],
			workedExample: {
				prompt: t("فاحص ينتقل من الخارج نهاراً إلى خزان مظلم ويبدأ فوراً. ما الخطر؟", "An inspector moves from daylight into a dark tank and starts immediately. What is the risk?"),
				solution: t("لم يكتمل تكيف العين مع الظلام، فتنخفض حساسية التباين وتُفوت عيوب خفيفة. يلزم انتظار زمن تكيف مناسب، وضبط الإضاءة، والتحقق من الرؤية وفق الإجراء.", "The eye has not adapted to darkness, so contrast sensitivity is reduced and faint flaws may be missed. Allow suitable adaptation time, set the lighting and verify vision per the procedure.")
			},
			exercise: {
				prompt: t("اذكر عاملين غير حدّة الإبصار يؤثران على رؤية عيب بصري.", "Name two factors other than visual acuity that affect seeing a visual flaw."),
				hint: t("فكر في الإضاءة والتباين والزاوية والمسافة.", "Think about lighting, contrast, angle and distance."),
				answer: t("أي عاملين من: التباين، مستوى الإضاءة، الإبهار، زاوية المشاهدة، المسافة، التكبير، تكيف العين، نظافة السطح.", "Any two of: contrast, illumination level, glare, viewing angle, distance, magnification, eye adaptation, surface cleanliness.")
			},
			quiz: quiz("vt-perception-q1", "لماذا لا تكفي حدّة إبصار جيدة وحدها لضمان كشف عيب بصري؟", "Why is good visual acuity alone not enough to guarantee visual flaw detection?", [
				["لأن العين لا ترى الألوان", "Because the eye cannot see colour"],
				["لأن التباين والإضاءة وزاوية المشاهدة تحدد الرؤية أيضاً", "Because contrast, lighting and viewing angle also determine visibility"],
				["لأن العدسات تمنع الرؤية", "Because lenses block vision"],
				["لأن العيب دائماً داخلي", "Because the flaw is always internal"]
			], 1, "القدرة على تمييز تفصيل لا تعني رؤيته عند تباين منخفض أو إضاءة غير مناسبة.", "Resolving detail does not mean seeing it under low contrast or unsuitable lighting."),
			quizBank: [quiz("vt-perception-q2", "لماذا تعد الإضاءة عاملاً حاسماً في الفحص البصري؟", "Why is lighting critical in visual testing?", [
				["لأنها تؤثر على قدرة العين على تمييز التفاصيل والتباين", "Because it affects the eye's ability to distinguish detail and contrast"],
				["لأنها تغير نوع المعدن", "Because it changes the metal type"],
				["لأنها تلغي الحاجة للمقياس", "Because it removes the need for gauges"],
				["لأنها تزيد سمك اللحام", "Because it increases weld thickness"]
			], 0, "التباين والإضاءة يحددان ما يمكن رؤيته وقياسه بصرياً.", "Contrast and lighting determine what can be seen and measured visually.", {
				category: "understanding",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("vt-perception-q3", "إذا كانت الإضاءة غير كافية، ما المخاطر المحتملة؟", "If lighting is insufficient, what is a likely risk?", [
				["تفويت عيوب سطحية أو قياس خاطئ", "Missing surface flaws or making wrong measurements"],
				["تحسن دقة القياس", "Improved measurement accuracy"],
				["لا تأثير على النتيجة", "No effect on result"],
				["زيادة حساسية MT تلقائياً", "Automatic MT sensitivity increase"]
			], 0, "ضعف الإضاءة يقلل قابلية اكتشاف العيوب والتفاصيل.", "Poor lighting reduces detectability of flaws and details.", {
				category: "application",
				difficulty: "easy",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-visual-acuity",
				"nde-contrast",
				"nde-light-response"
			],
			prerequisiteLessonIds: [],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-visual-acuity",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Visual Acuity of the Human Eye.", "Supporting reading: Penetrant — Visual Acuity of the Human Eye.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-contrast",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Contrast Sensitivity.", "Supporting reading: Penetrant — Contrast Sensitivity.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-light-response",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — The Human Eye’s Response to Light.", "Supporting reading: Penetrant — The Human Eye’s Response to Light.")
				}
			],
			governance: GOV$4,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "academic",
				moduleId: "mod_c_acad_vt"
			},
			textbook: {
				bookId: "book-vt",
				pageNumber: 1
			}
		},
		{
			id: "vt-weld-geometry",
			title: t("قياس هندسة الوصلة اللحامية", "Measuring weld joint geometry"),
			summary: t("من أين تقيس ارتفاع التاج، والإزاحة، والتأكل الحافي؟", "Where to measure cap height, Hi-Lo and undercut."),
			minutes: 22,
			objectives: [
				t("تعريف عناصر مقطع اللحام ومواضع القياس.", "Define weld cross-section features and measurement locations."),
				t("استخدام مقياس اللحام المناسب لكل قياس.", "Use the appropriate weld gauge for each measurement."),
				t("ربط القياس ببند القبول دون إصدار حكم من رقم منفرد.", "Relate measurements to acceptance clauses without judging from a single number.")
			],
			sections: [
				{
					heading: t("عناصر المقطع", "Cross-section features"),
					body: t("يتكون مقطع الوصلة من التاج والجذر والجانبين ومنطقة التأثير الحراري. يقاس ارتفاع التاج (cap height) وعرضه، والتأكل الحافي (undercut) وعمقه، والإزاحة (Hi-Lo) بين سطحين متقابلين، وزاوية إصبع القدم (toe angle). لكل بند تعريف وحدود في الكود المطبق، وقد تختلف بين الخدمات.", "A weld cross-section includes cap, root, flanks and heat-affected zone. Measure cap height and width, undercut depth, Hi-Lo offset between mating surfaces and toe angle. Each feature has a code definition and limits that can differ by service.")
				},
				{
					heading: t("الأدوات والطريقة", "Tools and method"),
					body: t("تُستخدم مقاييس مثل Cambridge gauge وHi-Lo gauge ومقياس عمق وفرجار. ثبّت المرجع على السطح الصحيح، واقرأ القيمة على المحور الصحيح، وسجل الوحدة. قِس في مواضع ممثلة وحدد أسوأ حالة بدلاً من متوسط يخفي موضعاً حرجاً. تحقق من معايرة الأداة وحالتها.", "Tools include Cambridge and Hi-Lo gauges, depth gauges and calipers. Datum the gauge on the correct surface, read the correct scale and record units. Measure representative locations and identify the worst case rather than an average that hides a critical point. Check tool condition and calibration.")
				},
				{
					heading: t("القبول ليس رقماً واحداً", "Acceptance is not one number"),
					body: t("قد يسمح الكود بتأكل حافي محدود الطول والعمق، أو يرفض أي إزاحة تتجاوز حداً محدداً. يجب معرفة نوع الوصلة والخدمة والإصدار. القياس الصحيح لا يعني القبول؛ إنما يغذي قراراً وفق معيار محدد وموقع محدد. وثّق المرجع والبند والنسخة.", "A code may allow limited undercut length and depth, or reject any offset beyond a stated limit. The joint type, service and edition must be known. A correct measurement does not mean acceptance; it feeds a decision against a specific criterion and location. Record the reference, clause and edition.")
				}
			],
			workedExample: {
				prompt: t("وصلة تناكبية بسماكة 12 mm، قياس Hi-Lo = 1.8 mm. هل تُقبل؟", "A 12 mm butt joint has a Hi-Lo reading of 1.8 mm. Is it accepted?"),
				solution: t("لا يمكن الحكم من الرقم وحده. يلزم بند الكود ونوع الخدمة والسماكة وطول الإزاحة. اذكر ذلك في التقرير واطلب المرجع المطبق؛ لا تعلن قبولاً أو رفضاً من قراءة معزولة.", "The number alone is insufficient. The code clause, service, thickness and extent are required. State this in the report and request the applicable reference; do not declare acceptance or rejection from an isolated reading.")
			},
			exercise: {
				prompt: t("اذكر ثلاثة عناصر هندسية تقاس في وصلة تناكبية.", "Name three geometric features measured on a butt weld."),
				hint: t("فكر في التاج، الإزاحة، والتأكل الحافي.", "Think cap, offset and undercut."),
				answer: t("مثل: ارتفاع التاج، عرض التاج، Hi-Lo، عمق/طول التأكل الحافي، زاوية toe، ارتفاع التقعر.", "For example: cap height, cap width, Hi-Lo, undercut depth/length, toe angle, concavity.")
			},
			quiz: quiz("vt-weld-geometry-q1", "ما الذي يجب فعله قبل إصدار حكم قبول على قياس هندسي؟", "What must be done before issuing an acceptance decision on a geometry reading?", [
				["مقارنة الرقم بمتوسط الأمثلة", "Compare the number with the average of examples"],
				["الرجوع إلى بند الكود المطبق ونوع الخدمة والإصدار", "Refer to the applicable code clause, service and edition"],
				["استخدام أكبر أداة متاحة", "Use the largest available tool"],
				["الاعتماد على رأي الفاحص فقط", "Rely only on inspector opinion"]
			], 1, "القبول يعتمد على معيار محدد وخدمة محددة، لا على الرقم وحده.", "Acceptance depends on a specific criterion and service, not a number alone."),
			quizBank: [quiz("vt-weld-geometry-q2", "أي أداة تستخدم عادة لقياس تقعر/تحدب اللحام وHi-Lo؟", "Which tool is commonly used to measure weld reinforcement and Hi-Lo?", [
				["مقياس لحام مثل Cambridge gauge", "A weld gauge such as a Cambridge gauge"],
				["مسبار UT فقط", "Only a UT probe"],
				["مقياس إشعاع", "Radiation meter"],
				["ميزان حرارة", "Thermometer"]
			], 0, "مقاييس اللحام مصممة لقياسات هندسة الوصلة.", "Weld gauges are designed for joint geometry measurements.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("vt-weld-geometry-q3", "لماذا يجب تسجيل الوحدة والمرجع عند قياس Hi-Lo؟", "Why must units and datum be recorded when measuring Hi-Lo?", [
				["لأن القراءة بدون مرجع ووحدة غير قابلة للتفسير أو التتبع", "Because a reading without datum and unit cannot be interpreted or traced"],
				["لأن الكود يمنع القياس", "Because code forbids measurement"],
				["لتغيير نتيجة القياس", "To change the measurement result"],
				["لإلغاء الحاجة للتقرير", "To avoid reporting"]
			], 0, "التتبع يعتمد على ما تم قياسه، كيف، وبأي وحدة.", "Traceability depends on what was measured, how, and in which unit.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: ["asnt-vt", "nde-materials"],
			prerequisiteLessonIds: ["vt-perception"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [{
				kind: "reading_support",
				sourceId: "asnt-vt",
				verified: true,
				note: t("مرجع قراءة داعم: Visual Testing — method overview.", "Supporting reading: Visual Testing — method overview.")
			}, {
				kind: "reading_support",
				sourceId: "nde-materials",
				verified: true,
				note: t("مرجع قراءة داعم: Physics — Materials and Processes.", "Supporting reading: Physics — Materials and Processes.")
			}],
			governance: GOV$4,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "academic",
				moduleId: "mod_c_acad_vt"
			},
			textbook: {
				bookId: "book-vt",
				pageNumber: 2
			},
			labId: "weld_inspector_gauge"
		},
		{
			id: "vt-lighting-surface",
			title: t("الإضاءة والسطح والفحص البصري البعيد", "Lighting, surface condition and remote visual inspection"),
			summary: t("ظروف المشاهدة تحدد ما إذا كان العيب مرئياً أصلاً.", "Viewing conditions determine whether a flaw is visible at all."),
			minutes: 18,
			objectives: [
				t("تحديد متطلبات الإضاءة والزاوية والمسافة.", "Specify lighting, angle and distance requirements."),
				t("شرح أثر تجهيز السطح والتلوث على الفحص.", "Explain how surface preparation and contamination affect inspection."),
				t("تقييد استخدام RVI وحدود دقة الصورة.", "State the limits of RVI and image resolution.")
			],
			sections: [
				{
					heading: t("إضاءة قابلة للقياس", "Measurable lighting"),
					body: t("تحدد المواصفة شدة الإضاءة عند السطح وحدود التباين. استخدم مقياس إضاءة معايراً وسجل القيمة والموضع. الضوء المنتشر يقلل الإبهار، بينما الضوء الجانبي يبرز النتوءات والخدوش. لا تعتمد على «الرؤية واضحة» كوصف بديل عن قياس.", "Specifications define surface illuminance and contrast requirements. Use a calibrated light meter, record the value and location. Diffuse light reduces glare while grazing light accentuates ridges and scratches. “Clearly visible” is not a substitute for measurement.")
				},
				{
					heading: t("السطح قبل العين", "Surface before eye"),
					body: t("الطلاء والزيت والصدأ والغبار تخفي العيوب وتغير التباين. يجب تنظيف السطح وفق الإجراء وإزالة ما يعوق الرؤية، مع الانتباه إلى أن التنظيف قد يغير حالة السطح المطلوب تقييمها. حدد ما إذا كان الفحص قبل أو بعد الطلاء وماذا يقبل الكود.", "Paint, oil, scale and dust hide flaws and alter contrast. Clean per procedure and remove obstructions, while noting that cleaning may change the surface state being assessed. Establish whether inspection is before or after coating and what the code permits.")
				},
				{
					heading: t("الفحص البعيد (RVI)", "Remote visual inspection (RVI)"),
					body: t("البورسكوب والكاميرا يسمحان بالوصول إلى مناطق ضيقة، لكن دقة الصورة والإضاءة والمسافة البؤرية تحدد ما يمكن رؤيته. يجب توثيق الطراز والمجال المرئي والتكبير ومصدر الإضاءة. الصورة الرقمية قد تُحسّن أو تُشوّه؛ لا تعالج الصورة بشكل يخفي دلالة.", "Borescopes and cameras reach confined areas, but resolution, lighting and working distance define what can be seen. Record the model, field of view, magnification and light source. Digital images can enhance or distort; do not process an image in a way that hides an indication.")
				}
			],
			workedExample: {
				prompt: t("صورة RVI تظهر خطاً داكناً، لكن الإضاءة مشبعة في الجزء العلوي. ما الخطوة؟", "An RVI image shows a dark line, but the upper area is overexposed. What next?"),
				solution: t("لا تُقيّم الخط من صورة غير مضبوطة. أعد التصوير بإضاءة مناسبة وزوايا مختلفة، وثبّت المسافة والتكبير، وقارن بصورة مرجعية. إن بقي الاحتمال، استخدم طريقة سطحية مكملة مثل PT أو MT حسب المادة.", "Do not assess the line from an improperly exposed image. Re-image with suitable lighting and different angles, fix distance and magnification, and compare with a reference. If the doubt remains, use a complementary surface method such as PT or MT as appropriate.")
			},
			exercise: {
				prompt: t("اذكر ثلاثة بيانات يجب تسجيلها مع صورة RVI.", "Name three data items to record with an RVI image."),
				hint: t("فكر في الجهاز والمسافة والتكبير والإضاءة والموقع.", "Think device, distance, magnification, lighting and location."),
				answer: t("مثل: الجهاز/العدسة، المسافة، التكبير أو مجال الرؤية، الإضاءة، الموقع، الزاوية، مرجع القياس.", "For example: device/lens, distance, magnification or field of view, lighting, location, angle, measurement reference.")
			},
			quiz: quiz("vt-lighting-surface-q1", "أي إجراء يحسن موثوقية الفحص البصري؟", "Which action improves the reliability of visual inspection?", [
				["الاعتماد على ضوء الهاتف", "Relying on a phone light"],
				["قياس الإضاءة وتسجيلها وضبط الزاوية والمسافة", "Measuring and recording illumination and controlling angle and distance"],
				["تنظيف السطح بعد الحكم فقط", "Cleaning only after judging"],
				["استخدام أعلى تكبير دائماً", "Always using maximum magnification"]
			], 1, "ظروف المشاهدة القابلة للقياس والتوثيق تجعل النتيجة قابلة للتكرار.", "Measurable, documented viewing conditions make the result repeatable."),
			quizBank: [quiz("vt-lighting-surface-q2", "ما الذي قد يخفيه سطح خشن أو ملون بشكل سيئ أثناء VT؟", "What can a rough or poorly conditioned surface hide during VT?", [
				["شقوق سطحية دقيقة أو دلالات صغيرة", "Fine surface cracks or small indications"],
				["عيوب تحت سطحية عميقة دائماً", "Always deep subsurface flaws"],
				["تركيب المادة الكيميائي", "Chemical composition"],
				["سرعة الموجة الصوتية", "Sound velocity"]
			], 0, "حالة السطح تؤثر مباشرة على إمكانية الرؤية.", "Surface condition directly affects visibility.", {
				category: "understanding",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("vt-lighting-surface-q3", "متى يكون التنظيف أو التحضير الإضافي ضرورياً قبل VT؟", "When is additional cleaning/preparation necessary before VT?", [
				["عندما تمنع الصدأ أو الطلاء أو الأوساخ رؤية منطقة الفحص", "When rust, paint or contamination prevents viewing the inspection area"],
				["دائماً غير مطلوب", "Never required"],
				["فقط بعد الإصلاح الإشعاعي", "Only after radiographic repair"],
				["عند استخدام UT فقط", "Only when using UT"]
			], 0, "لا يمكن تقييم ما لا يمكن رؤيته بوضوح.", "You cannot evaluate what cannot be clearly seen.", {
				category: "application",
				difficulty: "easy",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-pt-lighting",
				"nde-light-response",
				"nde-materials"
			],
			prerequisiteLessonIds: ["vt-perception"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-pt-lighting",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Quality Control of Lighting.", "Supporting reading: Penetrant — Quality Control of Lighting.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-light-response",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — The Human Eye’s Response to Light.", "Supporting reading: Penetrant — The Human Eye’s Response to Light.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-materials",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — Materials and Processes.", "Supporting reading: Physics — Materials and Processes.")
				}
			],
			governance: GOV$4,
			textbook: {
				bookId: "book-vt",
				pageNumber: 3
			},
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_vt"
			}
		},
		{
			id: "vt-records",
			title: t("التوثيق والدلالات الكاذبة والتحقق", "Records, false indications and verification"),
			summary: t("كيف تتحول الملاحظة إلى سجل يمكن الدفاع عنه؟", "How an observation becomes a defensible record."),
			minutes: 18,
			objectives: [
				t("بناء سجل فحص بصري مكتمل.", "Build a complete visual inspection record."),
				t("تمييز الدلالة الحقيقية من الكاذبة.", "Distinguish true from false indications."),
				t("اختيار طريقة مكملة عند الحاجة.", "Select a complementary method when needed.")
			],
			sections: [
				{
					heading: t("عناصر السجل", "Record content"),
					body: t("يشمل السجل هوية القطعة والموقع ونوع الوصلة والسطح والظروف والإضاءة والأداة والإصدار والمعيار والمشاهدات والمقاسات والصور. يجب أن يسمح لشخص آخر بإعادة الفحص عند نفس الموضع. الصور تحتاج مرجعاً للمقياس والاتجاه.", "A record includes part identity, location, joint type, surface, conditions, lighting, tools, edition, criterion, observations, dimensions and images. Another person should be able to repeat the examination at the same location. Images need a scale and orientation reference.")
				},
				{
					heading: t("الدلالات الكاذبة", "False indications"),
					body: t("قد تشبه الخدوش وآثار الأدوات وحدود الطلاء والانعكاسات شروخاً. غيّر زاوية الإضاءة وفحص السطح بعد التنظيف واستخدم التكبير. لا تسجل «شرخ» بناءً على مظهر واحد؛ سجل «دلالة خطية تحتاج تحققاً» ثم استخدم طريقة مناسبة.", "Scratches, tool marks, coating edges and reflections can resemble cracks. Change lighting angle, inspect after cleaning and use magnification. Do not record “crack” from one appearance; record “linear indication requiring verification” and apply an appropriate method.")
				},
				{
					heading: t("الطريقة المكملة", "Complementary method"),
					body: t("VT يكشف السطح فقط. إذا كان العيب مشتبهاً به تحت السطح أو داخل weld، فاستخدم UT أو RT. إذا كان سطحياً في مادة غير مغناطيسية، فقد يكون PT مناسباً. اختيار الطريقة يعتمد على المادة والهندسة ونوع العيب والكود، لا على التفضيل.", "VT sees surfaces only. If a flaw may be subsurface or internal to the weld, use UT or RT. For a surface flaw in a non-magnetic material, PT may be suitable. Method choice depends on material, geometry, flaw type and code, not preference.")
				}
			],
			workedExample: {
				prompt: t("ملاحظة خطية عند toe weld في فولاذ كربوني، والزاوية الثانية لا تظهرها. ما التسجيل؟", "A linear mark at a carbon-steel weld toe is not seen from a second angle. How do you record it?"),
				solution: t("سجل الموقع والمقاس والزاوية والإضاءة، واذكر أنها دلالة غير مؤكدة. أعد التنظيف وافحص بالتكبير، ثم استخدم MT للتحقق من العيب السطحي/القريب من السطح وفق الإجراء.", "Record location, size, angle and lighting, and state that it is unconfirmed. Re-clean, inspect with magnification, then use MT to verify a surface/near-surface flaw per procedure.")
			},
			exercise: {
				prompt: t("اذكر عنصرين يجب أن يتضمنا في صورة توثيق لعيب.", "Name two items that must accompany a flaw photograph."),
				hint: t("كيف تعرف الحجم والموقع لاحقاً؟", "How would you know size and location later?"),
				answer: t("مقياس أو مرجع أبعاد، وموقع/اتجاه واضح، مع تاريخ ومعرّف القطعة.", "A scale or dimensional reference, and a clear location/orientation, plus date and part ID.")
			},
			quiz: quiz("vt-records-q1", "ما أفضل وصف لدلالة بصرية غير مؤكدة؟", "What is the best description of an unconfirmed visual indication?", [
				["شرخ مؤكد", "Confirmed crack"],
				["عيب مرفوض", "Rejectable defect"],
				["دلالة خطية تحتاج تحققاً", "Linear indication requiring verification"],
				["لا شيء، تُهمل", "Nothing; ignore it"]
			], 2, "الوصف الأمين يحفظ المعلومة دون تجاوز الأدلة، ثم يوجه التحقق.", "An honest description preserves the observation without overclaiming and directs verification."),
			quizBank: [quiz("vt-records-q2", "ما أقل عناصر التوثيق البصري الجيد؟", "What are minimum elements of good visual inspection documentation?", [
				["الموقع، الحالة/الملاحظة، القياس، الصور/المرجع، والتاريخ/المفتش", "Location, observation, measurement, photo/reference, and date/inspector"],
				["اللون فقط", "Color only"],
				["رأي شخصي بدون بيانات", "Personal opinion without data"],
				["اسم الجهاز فقط", "Only instrument name"]
			], 0, "التوثيق الجيد يسمح بإعادة الفهم والمراجعة.", "Good documentation allows review and traceability.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("vt-records-q3", "لماذا لا ينبغي إصدار قرار قبول كودي دون مرجع الإصدار والفقرة؟", "Why should a code acceptance decision not be issued without edition/clause reference?", [
				["لأن متطلبات القبول تعتمد على الكود والإصدار والنطاق", "Because acceptance requirements depend on code, edition and scope"],
				["لأن الصور غير مسموحة", "Because photos are not allowed"],
				["لأن VT لا يحتاج معياراً أبداً", "Because VT never needs a standard"],
				["لأن التقرير يجب أن يكون قصيراً", "Because report must be short"]
			], 0, "قرار القبول قرار معياري/إجرائي ويجب أن يكون قابلاً للتتبع.", "Acceptance is a code/procedure decision and must be traceable.", {
				category: "critical_thinking",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-visual-acuity",
				"asnt-vt",
				"nde-pt-defect"
			],
			prerequisiteLessonIds: ["vt-weld-geometry", "vt-lighting-surface"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-visual-acuity",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Visual Acuity of the Human Eye.", "Supporting reading: Penetrant — Visual Acuity of the Human Eye.")
				},
				{
					kind: "reading_support",
					sourceId: "asnt-vt",
					verified: true,
					note: t("مرجع قراءة داعم: Visual Testing — method overview.", "Supporting reading: Visual Testing — method overview.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-defect",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Nature of the Defect.", "Supporting reading: Penetrant — Nature of the Defect.")
				}
			],
			governance: GOV$4,
			textbook: {
				bookId: "book-vt",
				pageNumber: 4
			},
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_vt"
			}
		}
	],
	standards: [
		"ASME Sec V Art. 9",
		"AWS D1.1 visual acceptance",
		"API 1104 visual acceptance"
	],
	sourceLanding: "https://www.nde-ed.org/NDETechniques/PenetrantTest/Introduction/visualacuity.xhtml",
	limits: t("لا يمنح المقرر صفة فاحص VT مؤهل. لا تغطي الأمثلة كل معايير القبول ولا تحل محل نسخة الكود أو تدريب العين والقياس العملي.", "This course does not qualify a VT inspector. Examples do not cover every acceptance criterion and do not replace the code edition or practical eye and measurement training.")
};
//#endregion
//#region src/data/ndeEd/pt.ts
var GOV$3 = {
	status: "approved",
	technicalReviewerRole: "PT Level III",
	lastUpdatedAt: "2026-11-24",
	lastReviewedAt: "2026-11-24",
	changeLog: ["2026-11-24: Baseline governance metadata and prerequisiteLessonIds added by educational audit pilot. SME/Level III review required."]
};
var ptCourse = {
	id: "nde-pt",
	disciplineId: "conventional_ndt",
	code: "PT",
	level: "foundation",
	accent: "#f472b6",
	title: t("السوائل النافذة (PT)", "Liquid Penetrant Testing (PT)"),
	subtitle: t("المبدأ، المواد، الضبط، التطبيق، والتفسير", "Principle, materials, control, application and interpretation"),
	description: t("مقرر كامل لطريقة السوائل النافذة: كيف يدخل النافذ في الشق، كيف تختار العائلة والمطوّر، كيف تضبط الحرارة والزمن والغسل، وكيف تفسر الدلالة دون تهويل. مبني على هيكل موضوعات nde-ed.org بصياغة وأمثلة أصلية.", "A complete liquid penetrant course: how penetrant enters a crack, how to select the family and developer, how to control temperature, time and washing, and how to interpret indications without overclaiming. Topic structure follows nde-ed.org with original wording and examples."),
	prerequisites: t("أساسيات الخاصية الشعرية وقياس الحرارة. يُفضل قراءة درس phy-capillary.", "Capillary action and temperature measurement basics. Completing phy-capillary is recommended."),
	outcomes: [
		t("شرح خطوات PT الست وربط كل خطوة بجودة النتيجة.", "Explain the six PT steps and link each to result quality."),
		t("اختيار نوع النافذ وطريقة الإزالة والمطوّر لحالة محددة.", "Select penetrant type, removal method and developer for a case."),
		t("ضبط الحرارة والمكوث والغسل والتجفيف والإضاءة وفق الإجراء.", "Control temperature, dwell, washing, drying and lighting per procedure."),
		t("تمييز الدلالة الحقيقية من الكاذبة وتسجيلها.", "Distinguish true from false indications and record them.")
	],
	lessons: [
		{
			id: "pt-principles",
			title: t("مبدأ العملية وخطواتها الست", "The process and its six steps"),
			summary: t("من التجويف الشعري إلى دلالة مرئية.", "From capillary entry to a visible indication."),
			minutes: 18,
			objectives: [
				t("ترتيب خطوات PT وتفسير هدف كل خطوة.", "Order PT steps and explain each purpose."),
				t("تحديد أنواع العيوب التي تكشفها الطريقة.", "Identify flaw types the method detects."),
				t("شرح لماذا الإزالة المفرطة أو الناقصة تفسد النتيجة.", "Explain why under- or over-removal ruins the result.")
			],
			sections: [
				{
					heading: t("التسلسل", "The sequence"),
					body: t("التسلسل المعتاد: تنظيف أولي، تطبيق النافذ، مكوث، إزالة الزائد، تجفيف، تطبيق المطوّر، مشاهدة وتفسير، ثم تنظيف لاحق. كل خطوة تحفظ أو تدمر ما قبلها. إذا لم يُنظف السطح، دخل النافذ في التلوث بدلاً من الشق؛ وإذا غُسل بقوة، خرج النافذ من العيب.", "The usual sequence is pre-cleaning, penetrant application, dwell, excess removal, drying, developer application, observation and interpretation, then post-cleaning. Each step preserves or destroys the previous one. Poor cleaning lets penetrant enter contamination instead of a crack; aggressive washing removes it from the flaw.")
				},
				{
					heading: t("ما الذي يُكشف", "What is detected"),
					body: t("PT يكشف العيوب المفتوحة للسطح في المواد غير المسامية: الشروخ، المسامية السطحية، نقص الانصهار السطحي، والتشققات الحرارية. لا يكشف العيوب الداخلية المغلقة. المواد المسامية مثل البطانة الخزفية أو السباكة الخشنة قد تحتاج طريقة مختلفة أو ضبطاً خاصاً.", "PT detects surface-breaking flaws in non-porous materials: cracks, surface porosity, surface lack of fusion and heat-affected cracking. It does not detect closed internal flaws. Porous materials such as ceramic coatings or coarse castings may need another method or special control.")
				},
				{
					heading: t("المقايضة بين الحساسية والضوضاء", "Sensitivity versus noise"),
					body: t("نافذ عالي الحساسية يكشف عيوباً أدق لكنه قد يبرز خشونة السطح والخدوش كدلالات كاذبة. الإنارة القوية والمطوّر الرقيق قد يزيدان التباين، لكنهما لا يصلحان سطحاً سيئاً. الإجراء يحدد العائلة والمستوى، لا «الأقوى دائماً».", "A high-sensitivity penetrant reveals finer flaws but may highlight surface roughness and scratches as false indications. Strong lighting and a thin developer can raise contrast but cannot rescue a poor surface. The procedure defines the family and level; “strongest” is not always best.")
				}
			],
			workedExample: {
				prompt: t("قطعة بها صدأ سطحي وطلاء جزئي. ابدأ من أين؟", "A part has surface rust and partial coating. Where do you start?"),
				solution: t("ابدأ بالتنظيف وإزالة ما يعوق وصول النافذ، مع التحقق من أن التنظيف لا يغير الحالة المطلوب تقييمها. بعد التجفيف طبق النافذ ثم اتبع المكوث والإزالة والتطوير وفق الإجراء. وثّق حالة السطح قبل الفحص.", "Start by cleaning and removing what blocks penetrant access, verifying cleaning does not change the condition to be assessed. Dry, apply penetrant, then follow dwell, removal and development per procedure. Record the surface condition before testing.")
			},
			exercise: {
				prompt: t("اذكر الخطوة التي تسبق تطبيق المطوّر ولماذا.", "Name the step before developer application and why."),
				hint: t("ماذا يحدث لو بقي الماء أو النافذ الزائد؟", "What happens if water or excess penetrant remains?"),
				answer: t("التجفيف (بعد إزالة النافذ الزائد والغسل). الرطوبة الزائدة تخفف المطوّر وتفسد تكوّن الطبقة وتسبب دلالات كاذبة.", "Drying (after excess removal and washing). Excess moisture dilutes developer, disrupts the layer and causes false indications.")
			},
			quiz: quiz("pt-principles-q1", "أي عيب لا يكشفه PT؟", "Which flaw does PT not detect?", [
				["شرخ سطحي مفتوح", "An open surface crack"],
				["نقص انصهار سطحي", "Surface lack of fusion"],
				["عيب داخلي مغلق", "A closed internal flaw"],
				["مسامية سطحية", "Surface porosity"]
			], 2, "PT يحتاج مساراً من السطح إلى العيب؛ العيب الداخلي المغلق غير قابل للوصول.", "PT needs a path from the surface; a closed internal flaw is unreachable."),
			quizBank: [quiz("pt-principles-q2", "لماذا لا يصلح PT للكشف عن عيوب تحت السطح غير المفتوحة؟", "Why is PT unsuitable for subsurface flaws that are not surface-breaking?", [
				["لأن النافذ يحتاج مساراً مفتوحاً للدخول", "Because penetrant needs an open path to enter"],
				["لأن النافذ مغناطيسي", "Because penetrant is magnetic"],
				["لأن PT يستخدم إشعاعاً", "Because PT uses radiation"],
				["لأن السطح دائماً شفاف", "Because surface is always transparent"]
			], 0, "خاصية PT تعتمد على الفتح السطحي.", "PT depends on surface-breaking openings.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("pt-principles-q3", "ما الخطر من الحكم على عمق العيب من دلالة PT؟", "What is the risk of judging flaw depth from a PT indication?", [
				["PT لا يقيس العمق؛ الدلالة السطحية قد لا تمثل الحجم الداخلي", "PT does not measure depth; surface indication may not represent internal size"],
				["PT يعطي عمقاً دقيقاً دائماً", "PT always gives exact depth"],
				["العمق يُقاس باللون فقط", "Depth is measured by color only"],
				["لا يوجد خطر", "There is no risk"]
			], 0, "PT طريقة سطحية للكشف، لا لتحديد العمق الداخلي.", "PT is a surface detection method, not an internal depth sizing method.", {
				category: "critical_thinking",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-pt-process",
				"nde-pt-proscons",
				"nde-capillary"
			],
			prerequisiteLessonIds: ["phy-capillary"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-pt-process",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Liquid Penetrant Inspection Process.", "Supporting reading: Penetrant — Liquid Penetrant Inspection Process.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-proscons",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Advantages and Disadvantages.", "Supporting reading: Penetrant — Advantages and Disadvantages.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-capillary",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — Capillary Action.", "Supporting reading: Physics — Capillary Action.")
				}
			],
			governance: GOV$3,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_pt"
			},
			textbook: {
				bookId: "book-pt",
				pageNumber: 1
			},
			labId: "pt_mt_darkroom"
		},
		{
			id: "pt-materials",
			title: t("النافذ والمستحلب والمطوّر", "Penetrant, emulsifier and developer"),
			summary: t("عائلات المواد وكيف تختار منها.", "Material families and how to choose among them."),
			minutes: 20,
			objectives: [
				t("التمييز بين النافذ المرئي والفلوري.", "Distinguish visible from fluorescent penetrant."),
				t("شرح طرق الإزالة المائية والزيتية والمذيبة.", "Explain water-washable, post-emulsifiable and solvent removal."),
				t("اختيار المطوّر المناسب لخشونة السطح.", "Select a developer suitable for the surface roughness.")
			],
			sections: [
				{
					heading: t("النافذ", "The penetrant"),
					body: t("النافذ المرئي يعتمد على لون قوي في الضوء الأبيض، والفلوري يعتمد على إصدار ضوء تحت UV-A. الفلوري عادة أعلى حساسية لكنه يحتاج غرفة مظلمة وفحصاً بالضوء الأسود. تُصنف النوافذ حسب الحساسية والطريقة، وتحدد المواصفة المستويات المقبولة.", "Visible penetrant relies on strong colour under white light; fluorescent penetrant emits under UV-A. Fluorescent usually offers higher sensitivity but needs a darkened area and black-light inspection. Penetrants are classified by sensitivity and method, with acceptable levels defined by the specification.")
				},
				{
					heading: t("الإزالة", "Removal"),
					body: t("المائي يُغسل مباشرة، والزيتي (post-emulsifiable) يحتاج مستحلباً قبل الغسل، والمذيب يُزال بالمسح. المستحلب الدهني أو المائي يجب أن يطبق بتركيز وزمن محددين؛ الإفراط في المستحلب يجعل النافذ قابلاً للغسل من داخل العيب أيضاً. المذيبة قد تترك بقايا وتؤثر على المطوّر.", "Water-washable penetrant is rinsed directly; post-emulsifiable penetrant needs an emulsifier before rinsing; solvent-removable is wiped. Emulsifier concentration and time must be controlled; over-emulsification makes penetrant wash out of the flaw itself. Solvents may leave residue and affect the developer.")
				},
				{
					heading: t("المطوّر", "The developer"),
					body: t("المطوّر الجاف والذواب في الماء والمعلق في الماء وغير المائي (مذيب) تختلف في السماكة والتباين وسهولة التطبيق. المطوّر الرقيق يزيد الحساسية لكنه قد لا يغطي خشونة عالية؛ الطبقة السميكة تخفي التفاصيل. اختر وفق الإجراء واختبر على عينة مرجعية.", "Dry powder, water-soluble, water-suspendible and non-aqueous (solvent) developers differ in thickness, contrast and ease of application. A thin film raises sensitivity but may not cover rough surfaces; a thick layer hides detail. Select per procedure and verify on a reference sample.")
				}
			],
			workedExample: {
				prompt: t("سبيكة مصقولة تريد أعلى حساسية، وخزان له سطح خشن. هل تختار نفس النظام؟", "A polished alloy needs maximum sensitivity; a tank has a rough surface. Same system?"),
				solution: t("ليس بالضرورة. المصقولة قد تناسب نافذاً فلورياً عالي الحساسية ومطوّراً رقيقاً، بينما الخشنة قد تحتاج مطوّراً أكثر سماكة/تغطية وتقليلاً للضوضاء. تحقق من حساسية النظام على عيب مرجعي بدلاً من الافتراض.", "Not necessarily. The polished part may suit high-sensitivity fluorescent penetrant and a thin developer, while the rough tank may need fuller developer coverage and noise control. Verify system sensitivity on a reference defect rather than assuming.")
			},
			exercise: {
				prompt: t("متى تحتاج مستحلباً في PT؟", "When is an emulsifier needed in PT?"),
				hint: t("فكر في النافذ الزيتي/القابل للإزالة بعد الاستحلاب.", "Think of post-emulsifiable penetrant."),
				answer: t("عند استخدام نافذ post-emulsifiable: يُطبق المستحلب بعد المكوث وقبل الغسل ليجعل النافذ الزائد قابلاً للإزالة.", "When using post-emulsifiable penetrant: apply emulsifier after dwell and before rinsing to make excess penetrant removable.")
			},
			quiz: quiz("pt-materials-q1", "ما وظيفة المطوّر؟", "What is the function of the developer?", [
				["زيادة دخول النافذ إلى الشق", "Increase penetrant ingress into the crack"],
				["سحب النافذ المحبوس إلى السطح لتكوين دلالة مرئية", "Draw trapped penetrant to the surface to form a visible indication"],
				["إزالة النافذ الزائد", "Remove excess penetrant"],
				["تبريد السطح", "Cool the surface"]
			], 1, "المطوّر يعمل كضاغط/ماص يسحب النافذ من العيب ويشكل طبقة ذات تباين.", "Developer acts as a blotter, drawing penetrant from the flaw into a contrasting layer."),
			quizBank: [quiz("pt-materials-q2", "ما دور المظهر (Developer) في PT؟", "What is the role of developer in PT?", [
				["سحب النافذ من العيب وتكوين دلالة مرئية", "Draw penetrant from discontinuity and form a visible indication"],
				["تنظيف السطح قبل النافذ", "Clean surface before penetrant"],
				["مغنطة القطعة", "Magnetize the part"],
				["قياس السمك", "Measure thickness"]
			], 0, "المظهر يساعد على إبراز الدلالة.", "Developer helps make the indication visible.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("pt-materials-q3", "ماذا يحدث عند إزالة زائدة للنافذ؟", "What can happen with over-removal of penetrant?", [
				["إزالة النافذ من العيب وإضعاف/فقد الدلالة", "Removing penetrant from flaw and weakening/losing indication"],
				["زيادة الدلالة دائماً", "Always increasing indication"],
				["تحسين الحساسية دائماً", "Always improving sensitivity"],
				["لا تأثير", "No effect"]
			], 0, "الغسل الزائد قد يقلل حساسية الكشف.", "Over-washing can reduce detection sensitivity.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-pt-penetrants",
				"nde-pt-developers",
				"nde-pt-emulsifiers",
				"nde-pt-removal"
			],
			prerequisiteLessonIds: ["pt-principles"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-pt-penetrants",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Penetrants.", "Supporting reading: Penetrant — Penetrants.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-developers",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Developers.", "Supporting reading: Penetrant — Developers.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-emulsifiers",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Emulsifiers.", "Supporting reading: Penetrant — Emulsifiers.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-removal",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Removal Process.", "Supporting reading: Penetrant — Removal Process.")
				}
			],
			governance: GOV$3,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_pt"
			},
			textbook: {
				bookId: "book-pt",
				pageNumber: 2
			}
		},
		{
			id: "pt-control",
			title: t("ضبط العملية: الحرارة والزمن والغسل والإضاءة", "Process control: temperature, time, washing and light"),
			summary: t("المتغيرات التي تصنع الفرق بين نتيجة موثوقة وضياع وقت.", "Variables that separate a reliable result from wasted effort."),
			minutes: 22,
			objectives: [
				t("تحديد الحرارة والزمن المطلوبين وفق الإجراء.", "Determine temperature and time requirements per procedure."),
				t("شرح مخاطر الغسل الزائد والتجفيف القوي.", "Explain the risks of over-washing and aggressive drying."),
				t("التحقق من الإضاءة وكفاءة النظام.", "Verify lighting and system performance.")
			],
			sections: [
				{
					heading: t("الحرارة والزمن", "Temperature and time"),
					body: t("تؤثر حرارة السطح والمواد في لزوجة النافذ وسرعة الدخول والتبخير. المواصفات تحدد نطاقاً مسموحاً؛ خارج النطاق قد يصبح النافذ لزجاً أو يتبخر بسرعة. زمن المكوث يبدأ من تغطية السطح ويحدده الإجراء ونوع العيب. لا تقصّر الزمن لتسريع العمل.", "Surface and material temperature affect penetrant viscosity, ingress rate and evaporation. Specifications define an acceptable range; outside it penetrant may become too viscous or evaporate quickly. Dwell starts when the surface is covered and is set by procedure and flaw type. Do not shorten it to save time.")
				},
				{
					heading: t("الغسل والتجفيف", "Washing and drying"),
					body: t("الغسل بالماء يهدف لإزالة النافذ السطحي فقط. ضغط مرتفع أو مسافة قريبة أو زمن طويل يسحب النافذ من العيب. التجفيف بتيار ساخن قوي قد يطرده أيضاً ويشقق طبقة المطوّر. استخدم الضغط والزمن والحرارة المحددة، وافحص تحت نفس ظروف الإضاءة.", "Water washing removes only surface penetrant. High pressure, a close nozzle or a long rinse can draw penetrant out of the flaw. Hot, strong drying can also drive it out and crack the developer layer. Use the specified pressure, time and temperature, and inspect under the same lighting conditions.")
				},
				{
					heading: t("التحقق من النظام", "System performance"),
					body: t("تُفحص المواد دورياً: حساسية النافذ، تلوث الحوض، تركيز المطوّر، شدة UV-A، وشدة الضوء الأبيض، وكفاءة الغسل. تستخدم كتلة مرجعية ذات عيوب معروفة للتحقق من النظام كاملاً. السجلات تثبت أن النتيجة صادرة عن نظام مضبوط لا عن صدفة.", "Materials are checked periodically: penetrant sensitivity, bath contamination, developer concentration, UV-A intensity, white-light intensity and rinse performance. A reference block with known defects verifies the whole system. Records show the result came from a controlled system, not chance.")
				}
			],
			workedExample: {
				prompt: t("فاحص رفع ضغط الغسل لتسريع العمل، فاختفت دلالة صغيرة. ما التفسير؟", "An inspector raised rinse pressure to speed up work and a small indication disappeared. Why?"),
				solution: t("الغسل المفرط سحب النافذ من الشق. الدلالة لم «تُصلح»؛ بل أُزيلت مادتها. يجب إعادة التنظيف والتطبيق بالضغط والزمن المعتمدين، ثم التحقق بكتلة مرجعية.", "Over-washing drew penetrant out of the crack. The indication was not corrected; its material was removed. Re-clean and reapply using approved pressure and time, then verify with a reference block.")
			},
			exercise: {
				prompt: t("اذكر متغيرين يجب تسجيلهما في تقرير PT غير نوع النافذ.", "Name two PT variables to record besides penetrant type."),
				hint: t("فكر في الزمن والحرارة والإضاءة والمطوّر.", "Think time, temperature, lighting and developer."),
				answer: t("مثل: زمن المكوث، حرارة السطح، نوع المطوّر، زمن التطوير، شدة الإضاءة/UV-A، ضغط الغسل.", "For example: dwell time, surface temperature, developer type, development time, lighting/UV-A intensity, rinse pressure.")
			},
			quiz: quiz("pt-control-q1", "ماذا يسبب الغسل المفرط؟", "What does over-washing cause?", [
				["زيادة حساسية الكشف", "Increased detection sensitivity"],
				["سحب النافذ من العيب وضياع الدلالة", "Removing penetrant from the flaw and losing the indication"],
				["تحسين التصاق المطوّر", "Better developer adhesion"],
				["تقليل زمن المكوث", "Reduced dwell time"]
			], 1, "الغسل الزائد يزيل النافذ المحبوس، خاصة من العيوب الضيقة.", "Excess washing removes trapped penetrant, especially from tight flaws."),
			quizBank: [quiz("pt-control-q2", "لماذا يجب التحكم في زمن التشبع (dwell time)?", "Why must dwell time be controlled?", [
				["لإتاحة وقت كافٍ لدخول النافذ دون انحراف عن الإجراء", "To allow adequate penetrant entry without deviating from procedure"],
				["لتسخين المعدن", "To heat the metal"],
				["لتغيير لون العيب", "To change flaw color"],
				["لإلغاء خطوة التنظيف", "To skip cleaning"]
			], 0, "زمن التشبع متغير إجرائي حاسم.", "Dwell time is a critical procedure variable.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("pt-control-q3", "ما الذي يجب التحقق منه قبل تقييم دلالات الفلورسنت؟", "What must be checked before evaluating fluorescent indications?", [
				["شدة الإضاءة UV/البيئة المناسبة وظروف الفحص", "UV intensity/appropriate environment and inspection conditions"],
				["لون قفازات المفتش فقط", "Only inspector glove color"],
				["سرعة الموجة", "Wave speed"],
				["سمك الطلاء الداخلي", "Internal coating thickness"]
			], 0, "شروط الرؤية جزء من صلاحية الفحص.", "Viewing conditions are part of inspection validity.", {
				category: "application",
				difficulty: "easy",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-pt-temperature",
				"nde-pt-dwell",
				"nde-pt-wash",
				"nde-pt-drying",
				"nde-pt-lighting",
				"nde-pt-performance"
			],
			prerequisiteLessonIds: ["pt-materials"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-pt-temperature",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Process Control of Temperature.", "Supporting reading: Penetrant — Process Control of Temperature.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-dwell",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Quality Control of Dwell.", "Supporting reading: Penetrant — Quality Control of Dwell.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-wash",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Quality Control of Wash.", "Supporting reading: Penetrant — Quality Control of Wash.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-drying",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Quality Control of Drying.", "Supporting reading: Penetrant — Quality Control of Drying.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-lighting",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Quality Control of Lighting.", "Supporting reading: Penetrant — Quality Control of Lighting.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-performance",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — System Performance Check.", "Supporting reading: Penetrant — System Performance Check.")
				}
			],
			governance: GOV$3,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-pt",
				pageNumber: 3
			}
		},
		{
			id: "pt-application",
			title: t("التجهيز والاختيار والتطبيق والإزالة", "Preparation, selection, application and removal"),
			summary: t("قرارات عملية قبل أن يلمس النافذ السطح.", "Practical decisions before penetrant touches the surface."),
			minutes: 20,
			objectives: [
				t("تقييم تجهيز السطح واختيار طريقة الإزالة.", "Assess surface preparation and select a removal method."),
				t("ضبط التطبيق والمكوث وتفادي الجفاف.", "Control application and dwell and avoid drying out."),
				t("إزالة النافذ الزائد دون إتلاف الدلالة.", "Remove excess penetrant without damaging indications.")
			],
			sections: [
				{
					heading: t("التجهيز والاختيار", "Preparation and selection"),
					body: t("التجهيز يهدف لفتح العيب وإزالة ما يعوق الدخول دون إغلاقه. قد تحتاج أسطح الآلات أو اللحامات إلى تنظيف ميكانيكي أو كيميائي مناسب. اختيار الطريقة يعتمد على حجم القطعة وعددها وخشونة السطح وتوافر الماء والكهرباء والحساسية المطلوبة.", "Preparation aims to open the flaw and remove obstructions without sealing it. Machined surfaces or welds may need suitable mechanical or chemical cleaning. Method selection depends on part size, quantity, roughness, availability of water and power, and required sensitivity.")
				},
				{
					heading: t("التطبيق والمكوث", "Application and dwell"),
					body: t("يُطبق النافذ بطريقة تغطي السطح بالكامل: غمر، رش، فرشاة، أو تدفق. يجب ألا يجف النافذ على السطح أثناء المكوث. الحرارة العالية والرياح والتجفيف السريع تقلل الزمن الفعلي. استخدم كمية كافية وسجّل الطريقة، ولا تعتمد على طبقة رقيقة غير مكتملة.", "Apply penetrant so it covers the surface completely: immersion, spray, brush or flow. It must not dry on the surface during dwell. High temperature, draughts and rapid drying reduce effective time. Use sufficient quantity, record the method, and avoid an incomplete thin film.")
				},
				{
					heading: t("الإزالة", "Removal"),
					body: t("الإزالة تختلف حسب العائلة: غسل مائي فوري، استحلاب ثم غسل، أو مسح بمذيب. في جميع الحالات احتفظ بطبقة رقيقة من النافذ على السطح لتجنب الإفراط. لا تعيد استخدام ماء ملوث أو مذيبات متسخة. جفف قبل المطوّر بالطريقة المعتمدة.", "Removal depends on the family: immediate water rinse, emulsify then rinse, or solvent wipe. In all cases keep the removal controlled to avoid over-removal. Do not reuse contaminated water or dirty solvents. Dry before developer using the approved method.")
				}
			],
			workedExample: {
				prompt: t("قطعة كبيرة الحجم لا يمكن غمرها، وسطحها ناعم. اختر طريقة تطبيق وإزالة.", "A large part cannot be immersed and has a smooth surface. Choose application and removal."),
				solution: t("يمكن التطبيق بالرش أو التدفق مع تغطية كاملة، ثم إزالة وفق العائلة (غسل/استحلاب/مسح). يجب التحقق من أن التغطية وصلت لكل السطح وأن الإزالة لم تتجاوز الحد. القرار النهائي وفق الإجراء والمواصفة.", "Spray or flow application with full coverage is possible, then removal per family (rinse/emulsify/wipe). Verify full coverage and controlled removal. The final choice follows the procedure and specification.")
			},
			exercise: {
				prompt: t("لماذا لا يجوز أن يجف النافذ على السطح قبل الإزالة؟", "Why must penetrant not dry on the surface before removal?"),
				hint: t("ما الذي يحدث للمادة الصلبة داخل الشق؟", "What happens to material inside the crack?"),
				answer: t("الجفاف يثبت النافذ ويجعله أصعب في الإزالة، وقد يمنع خروجه من العيب في مرحلة التطوير ويسبب دلالات كاذبة أو ضعيفة.", "Drying fixes penetrant, makes removal harder and can prevent it from emerging during development, causing false or weak indications.")
			},
			quiz: quiz("pt-application-q1", "ما الهدف من التجهيز قبل PT؟", "What is the purpose of preparation before PT?", [
				["إغلاق الشقوق", "Sealing cracks"],
				["إزالة ما يعوق دخول النافذ دون إغلاق العيب", "Removing obstructions to penetrant entry without sealing the flaw"],
				["تسخين السطح", "Heating the surface"],
				["تلوين السطح", "Colouring the surface"]
			], 1, "التنظيف يفتح مسار الدخول؛ الإغلاق أو التلوث يمنع الكشف.", "Cleaning opens the entry path; sealing or contamination prevents detection."),
			quizBank: [quiz("pt-application-q2", "ما التسلسل العام الصحيح في PT؟", "What is the general PT sequence?", [
				["تنظيف، نافذ، إزالة، تجفيف حسب الطريقة، مظهر، تقييم، تنظيف نهائي", "Clean, penetrant, removal, dry as applicable, develop, evaluate, post-clean"],
				["مظهر، نافذ، تنظيف، تقييم", "Develop, penetrant, clean, evaluate"],
				["إزالة، نافذ، تنظيف", "Removal, penetrant, clean"],
				["تقييم ثم تنظيف فقط", "Evaluate then clean only"]
			], 0, "الترتيب الإجرائي ضروري لصحة النتيجة.", "Procedure sequence is essential for valid results.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("pt-application-q3", "إذا بقيت خلفية حمراء/فلورية قوية بعد الإزالة، ما المشكلة المحتملة؟", "If strong background remains after removal, what is the likely issue?", [
				["إزالة غير كافية أو تقنية غير مناسبة قد تخفي الدلالات", "Insufficient removal or unsuitable technique may mask indications"],
				["الفحص ممتاز دائماً", "Inspection is always excellent"],
				["العيوب اختفت", "Flaws disappeared"],
				["لا حاجة للمظهر", "No developer needed"]
			], 0, "الخلفية العالية تقلل تباين الدلالة.", "High background reduces indication contrast.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-pt-preparation",
				"nde-pt-selection",
				"nde-pt-application",
				"nde-pt-removal",
				"nde-pt-developers"
			],
			prerequisiteLessonIds: ["pt-control"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-pt-preparation",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Preparation of Part.", "Supporting reading: Penetrant — Preparation of Part.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-selection",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Selection of a Technique.", "Supporting reading: Penetrant — Selection of a Technique.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-application",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Application and Dwell Time.", "Supporting reading: Penetrant — Application and Dwell Time.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-removal",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Removal Process.", "Supporting reading: Penetrant — Removal Process.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-developers",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Developers.", "Supporting reading: Penetrant — Developers.")
				}
			],
			governance: GOV$3,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-pt",
				pageNumber: 4
			}
		},
		{
			id: "pt-interpretation",
			title: t("تفسير الدلالات والسلامة", "Indication interpretation and safety"),
			summary: t("دلالة حمراء ليست حكماً؛ والسلامة جزء من الإجراء.", "A red indication is not a verdict; safety is part of the procedure."),
			minutes: 20,
			objectives: [
				t("تصنيف الدلالة وحجمها وسببها المحتمل.", "Classify an indication, its size and likely cause."),
				t("تمييز الدلالة الكاذبة من الحقيقية.", "Distinguish false from true indications."),
				t("تطبيق ضوابط السلامة وإدارة المواد.", "Apply safety controls and material handling.")
			],
			sections: [
				{
					heading: t("قراءة الدلالة", "Reading an indication"),
					body: t("الدلالة هي أثر مرئي، وليست بالضرورة عيباً. سجل الشكل والاتجاه والطول والعرض والموقع. الدلالة الخطية الحادة قد تشير لشرخ، والمتقطعة المتفرقة قد تشير لمسامية. المقارنة مع كتلة مرجعية والإضاءة المناسبة تساعدان في التصنيف.", "An indication is a visible trace, not necessarily a defect. Record shape, orientation, length, width and location. A sharp linear indication may suggest a crack; scattered rounded indications may suggest porosity. Comparison with a reference block and suitable lighting aid classification.")
				},
				{
					heading: t("الدلالات الكاذبة", "False indications"),
					body: t("خدوش المعالجة، حدود الطلاء، آثار الفرشاة، تلوث المطوّر، وعدم التجفيف الكافي قد تظهر كدلالات. بعضها يختفي عند إعادة التنظيف. لا ترفض قطعة بناءً على دلالة واحدة دون استبعاد الأسباب السطحية وإعادة الفحص.", "Machining scratches, coating edges, brush marks, developer contamination and incomplete drying can appear as indications. Some disappear after re-cleaning. Do not reject a part from one indication without excluding surface causes and re-examining.")
				},
				{
					heading: t("السلامة وإدارة المواد", "Safety and material handling"),
					body: t("النوافذ والمذيبات والمستحلبات قد تكون قابلة للاشتعال أو مهيجة أو ضارة بالبيئة. استخدم تهوية مناسبة وقفازات ونظارات الحماية، وافحص UV-A دون النظر المباشر إلى المصدر. تخلص من المواد المستعملة وفق اللوائح، ولا تصرفها في الصرف العام.", "Penetrants, solvents and emulsifiers may be flammable, irritant or environmentally harmful. Use suitable ventilation, gloves and eye protection, and inspect UV-A without looking directly at the source. Dispose of used materials per regulations; do not discharge to drains.")
				}
			],
			workedExample: {
				prompt: t("دلالة حمراء دائرية صغيرة على سطح مصقول؛ هل هي مسامية؟", "A small round red indication on a polished surface: is it porosity?"),
				solution: t("ليست بالضرورة. قد تكون ثقباً أو خدشاً أو قطرة نافذ. أعد التنظيف والفحص، واستخدم التكبير والزاوية، وقارن بكتلة مرجعية. إن بقيت، سجلها كدلالة وقيّمها وفق معيار القبول وطبيعة المادة.", "Not necessarily; it could be a pit, scratch or penetrant droplet. Re-clean and re-examine with magnification and different angles, and compare with a reference block. If it remains, record it as an indication and assess against the acceptance criterion and material.")
			},
			exercise: {
				prompt: t("اذكر ضابط سلامة واحداً خاصاً بفحص PT الفلوري.", "Name one safety control specific to fluorescent PT."),
				hint: t("فكر في الضوء الأسود والمخاطر الضوئية.", "Think black light and optical hazards."),
				answer: t("استخدام نظارات واقية من UV-A، وعدم النظر المباشر إلى المصدر، وحماية الجلد والعينين، مع تهوية مناسبة.", "Use UV-A protective eyewear, avoid direct viewing of the source, protect skin and eyes, and ensure suitable ventilation.")
			},
			quiz: quiz("pt-interpretation-q1", "هل كل دلالة في PT تعني وجود عيب مرفوض؟", "Does every PT indication mean a rejectable defect?", [
				["نعم، الدلالة تعني الرفض", "Yes, an indication means rejection"],
				["لا؛ توجد دلالات كاذبة ويجب تقييمها وفق المعيار", "No; false indications exist and must be assessed against the criterion"],
				["نعم، إلا في الفولاذ", "Yes, except in steel"],
				["لا، كل الدلالات كاذبة", "No, all indications are false"]
			], 1, "الدلالة أثر يحتاج تفسيراً؛ قد تكون سطحية أو كاذبة، والقبول يعتمد على المعيار.", "An indication is a trace needing interpretation; it may be superficial or false, and acceptance depends on the criterion."),
			quizBank: [quiz("pt-interpretation-q2", "ما الفرق بين دلالة ذات صلة ودلالة غير ذات صلة؟", "What is the difference between relevant and non-relevant indication?", [
				["ذات الصلة ناتجة عن انقطاع حقيقي؛ غير ذات الصلة بسبب هندسة/تلوث/سبب آخر", "Relevant comes from a true discontinuity; non-relevant from geometry/contamination/other cause"],
				["لا يوجد فرق", "No difference"],
				["غير ذات الصلة تعني رفضاً دائماً", "Non-relevant always means reject"],
				["ذات الصلة تعني قبولاً دائماً", "Relevant always means accept"]
			], 0, "التصنيف ليس قرار قبول نهائي بحد ذاته.", "Classification is not by itself a final acceptance decision.", {
				category: "understanding",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("pt-interpretation-q3", "بعد العثور على دلالة خطية ذات صلة، ما الخطوة الصحيحة؟", "After finding a relevant linear indication, what is the correct step?", [
				["توثيقها وتقييمها وفق الإجراء/الكود المعتمد من شخص مؤهل", "Document and evaluate per approved procedure/code by qualified personnel"],
				["مسحها وإعادة الطلاء فوراً", "Wipe and repaint immediately"],
				["اعتبارها قبولاً تلقائياً", "Automatically accept it"],
				["تجاهلها إن كانت قصيرة", "Ignore if short"]
			], 0, "التوثيق والتقييم المؤهل ضروريان.", "Qualified documentation and evaluation are required.", {
				category: "critical_thinking",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-pt-defect",
				"nde-pt-safety",
				"nde-pt-performance"
			],
			prerequisiteLessonIds: ["pt-application"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-pt-defect",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Nature of the Defect.", "Supporting reading: Penetrant — Nature of the Defect.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-safety",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Health and Safety Precautions.", "Supporting reading: Penetrant — Health and Safety Precautions.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-performance",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — System Performance Check.", "Supporting reading: Penetrant — System Performance Check.")
				}
			],
			governance: GOV$3,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-pt",
				pageNumber: 6
			}
		}
	],
	standards: [
		"ASME Sec V Art. 6",
		"ASTM E165 / E1417",
		"ISO 3452"
	],
	sourceLanding: "https://www.nde-ed.org/NDETechniques/PenetrantTest/index.xhtml",
	limits: t("المقرر لا يؤهل فاحص PT ولا يحدد نطاقات الحرارة أو الأزمنة الملزمة. استخدم إجراءً معتمداً ومواصفة العقد ونسخة الكود المطلوبة.", "The course does not qualify a PT inspector or set mandatory temperature or time ranges. Use an approved procedure, the contract specification and the required code edition.")
};
//#endregion
//#region src/data/ndeEd/mt.ts
var GOV$2 = {
	status: "approved",
	technicalReviewerRole: "MT Level III",
	lastUpdatedAt: "2026-11-24",
	lastReviewedAt: "2026-11-24",
	changeLog: ["2026-11-24: Baseline governance metadata and prerequisiteLessonIds added by educational audit pilot. SME/Level III review required."]
};
var mtCourse = {
	id: "nde-mt",
	disciplineId: "conventional_ndt",
	code: "MT",
	level: "foundation",
	accent: "#f59e0b",
	title: t("الجسيمات المغناطيسية (MT)", "Magnetic Particle Testing (MT)"),
	subtitle: t("المبدأ، التمغنط، الجسيمات، المعدات، والتفسير", "Principle, magnetization, particles, equipment and interpretation"),
	description: t("مقرر في فحص الجسيمات المغناطيسية للمواد الفيرومغناطيسية: كيف يتسرب الفيض عند العيب، كيف تختار اتجاه التمغنط وشدة المجال، وكيف تتحكم في الجسيمات والإضاءة. الموضوعات متتبعة لهيكل nde-ed.org والصياغة أصلية.", "A magnetic particle course for ferromagnetic materials: how flux leaks at a flaw, how to choose magnetization direction and field strength, and how to control particles and lighting. Topics follow the nde-ed.org structure with original wording."),
	prerequisites: t("أساسيات المغناطيسية ومنحنى B-H. يُفضل إكمال phy-magnetism.", "Magnetism and B-H loop basics. Completing phy-magnetism is recommended."),
	outcomes: [
		t("تفسير تسرب الفيض واتجاه المجال المطلوب.", "Explain flux leakage and the required field direction."),
		t("اختيار طريقة تمغنط مناسبة لهندسة القطعة.", "Select a magnetization method for part geometry."),
		t("ضبط الجسيمات والتعليق والإضاءة.", "Control particles, suspension and lighting."),
		t("تفسير الدلالات وإزالة المغنطة وتوثيق النتيجة.", "Interpret indications, demagnetize and record the result.")
	],
	lessons: [
		{
			id: "mt-principles",
			title: t("تسرب الفيض واتجاه العيب", "Flux leakage and flaw orientation"),
			summary: t("لماذا يظهر العيب فقط عندما يقطع خطوط الفيض؟", "Why a flaw appears only when it interrupts flux lines."),
			minutes: 18,
			objectives: [
				t("شرح تكون القطبين عند العيب.", "Explain pole formation at a discontinuity."),
				t("ربط اتجاه المجال باتجاه العيب.", "Relate field direction to flaw direction."),
				t("تحديد المواد والحدود العمقية للطريقة.", "Identify suitable materials and depth limits.")
			],
			sections: [
				{
					heading: t("أساس الكشف", "Detection basis"),
					body: t("عند تمغنط مادة فيرومغناطيسية تنتشر خطوط الفيض داخلها. إذا قطع عيبٌ هذه الخطوط، تنحرف الخطوط إلى السطح وتتكون مناطق قطبية تجذب الجسيمات. الدلالة هي تجمع جسيمات عند تسرب الفيض. إذا كان العيب موازياً للفيض، لا يحدث تسرب كافٍ وقد يُفوَّت.", "When a ferromagnetic part is magnetized, flux lines travel through it. If a discontinuity interrupts them, lines divert to the surface and form poles that attract particles. The indication is a particle build-up at the leakage site. If the flaw is parallel to the flux, leakage may be insufficient and the flaw missed.")
				},
				{
					heading: t("الاتجاه والعمق", "Direction and depth"),
					body: t("أفضل كشف عندما يكون المجال عمودياً تقريباً على العيب. لذلك تُستخدم غالباً مغنطة طولية ومحيطية. الكشف يتركز عند السطح وقريباً منه؛ العمق الفعلي يعتمد على نوع التيار وشدة المجال وهندسة القطعة. العيوب العميقة قد تظهر بضعف أو لا تظهر.", "Detection is best when the field is roughly perpendicular to the flaw, so longitudinal and circumferential magnetization are often combined. Detection is concentrated at and near the surface; actual depth depends on current type, field strength and geometry. Deep flaws may be weak or invisible.")
				},
				{
					heading: t("المواد المناسبة", "Suitable materials"),
					body: t("تشمل المواد الفيرومغناطيسية الفولاذ الكربوني والمنخفض السبائكية وبعض الفولاذ المقاوم للصدأ الفيريتي/المارتنسيتي. الفولاذ الأوستنيتي والألومنيوم والنحاس والتيتانيوم غير مناسبة. يجب التحقق من قابلية المادة للمغنطة قبل الفحص، لا الافتراض من الاسم التجاري.", "Ferromagnetic materials include carbon and low-alloy steels and some ferritic/martensitic stainless steels. Austenitic stainless, aluminium, copper and titanium are unsuitable. Verify magnetizability before testing; do not infer it from a trade name.")
				}
			],
			workedExample: {
				prompt: t("شق طولي في أنبوب. أي اتجاه مجال تختار أولاً؟", "A longitudinal crack in a pipe. Which field direction first?"),
				solution: t("استخدم مجالاً محيطياً (circumferential) ليكون عمودياً على الشق الطولي. يضاف اتجاه طولي للكشف عن الشقوق العرضية. لا تعتمد على اتجاه واحد لتغطية كل الاحتمالات.", "Use a circumferential field to be perpendicular to the longitudinal crack. Add a longitudinal direction for transverse cracks. Do not rely on one direction to cover all possibilities.")
			},
			exercise: {
				prompt: t("لماذا لا يُكشف شق موازٍ لخطوط الفيض جيداً؟", "Why is a crack parallel to flux lines poorly detected?"),
				hint: t("فكر في انحراف الخطوط وتكوين الأقطاب.", "Think about flux diversion and pole formation."),
				answer: t("لأن الخطوط لا تُقطع بشكل كافٍ، فلا يتكون تسرب واضح إلى السطح ولا تجذب الجسيمات.", "The lines are not interrupted enough, so no clear surface leakage forms and particles are not attracted.")
			},
			quiz: quiz("mt-principles-q1", "أي مادة لا تصلح لفحص MT؟", "Which material is unsuitable for MT?", [
				["فولاذ كربوني", "Carbon steel"],
				["فولاذ مارتنزيتي مقاوم للصدأ", "Martensitic stainless steel"],
				["ألومنيوم", "Aluminium"],
				["حديد زهر فيرومغناطيسي", "Ferromagnetic cast iron"]
			], 2, "الألومنيوم غير فيرومغناطيسي؛ MT يحتاج مادة قابلة للمغنطة.", "Aluminium is not ferromagnetic; MT requires a magnetizable material."),
			quizBank: [quiz("mt-principles-q2", "ما شرط المادة الأساسية لاستخدام MT؟", "What is a basic material requirement for MT?", [
				["أن تكون حديدية مغناطيسية (ferromagnetic)", "It must be ferromagnetic"],
				["أن تكون شفافة", "It must be transparent"],
				["أن تكون بلاستيكية", "It must be plastic"],
				["أن تكون مشعة", "It must be radioactive"]
			], 0, "MT يعتمد على المغنطة وتسرب الفيض.", "MT relies on magnetization and flux leakage.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("mt-principles-q3", "ما الذي تكتشفه MT عادة؟", "What does MT typically detect?", [
				["عيوب سطحية وقريبة من السطح في المواد الحديدية", "Surface and near-surface flaws in ferromagnetic materials"],
				["جميع العيوب العميقة في الألومنيوم", "All deep flaws in aluminum"],
				["تركيب الكيميائي", "Chemical composition"],
				["سمك الطلاء بدقة", "Exact coating thickness"]
			], 0, "MT فعّال للسطح وقرب السطح ضمن حدود الطريقة.", "MT is effective at/near surface within method limits.", {
				category: "understanding",
				difficulty: "easy",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-mt-principles",
				"nde-mt-magnetism",
				"nde-mt-orientation"
			],
			prerequisiteLessonIds: ["phy-magnetism"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-mt-principles",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Basic Principles.", "Supporting reading: Magnetic Particle — Basic Principles.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-magnetism",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — The Use of Magnetism in NDT.", "Supporting reading: Magnetic Particle — The Use of Magnetism in NDT.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-orientation",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Field Orientation and Flaw Detectability.", "Supporting reading: Magnetic Particle — Field Orientation and Flaw Detectability.")
				}
			],
			governance: GOV$2,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_mt"
			},
			textbook: {
				bookId: "book-mt",
				pageNumber: 1
			},
			labId: "pt_mt_darkroom"
		},
		{
			id: "mt-magnetization",
			title: t("طرق التمغنط والمجال", "Magnetization methods and field"),
			summary: t("اليوك والبرود والملف والتيار: أيها يناسب القطعة؟", "Yoke, prod, coil and current: which suits the part?"),
			minutes: 22,
			objectives: [
				t("مقارنة اليوك والبرود والملف والموصل المركزي.", "Compare yoke, prod, coil and central conductor."),
				t("شرح أثر نوع التيار على العمق.", "Explain how current type affects depth."),
				t("استخدام نسبة L/D والحالة المستمرة/المتبقية.", "Use L/D ratio and continuous/residual magnetization.")
			],
			sections: [
				{
					heading: t("الطرق", "Methods"),
					body: t("اليوك يولد مجالاً بين قطبيه ويناسب الأسطح واللحامات. البرود يمرر تياراً عبر القطعة ويترك آثاراً. الملف يولد مجالاً طولياً، والموصل المركزي يولد مجالاً محيطياً داخل التجاويف. اختيار الطريقة يعتمد على الشكل والوصول واتجاه العيب المطلوب.", "A yoke creates a field between its poles and suits surfaces and welds. Prods pass current through the part and may leave marks. A coil produces a longitudinal field; a central conductor produces a circumferential field inside bores. Selection depends on shape, access and the flaw direction sought.")
				},
				{
					heading: t("التيار والعمق", "Current and depth"),
					body: t("التيار المتردد (AC) يُستخدم غالباً مع اليوك ويركز المجال قرب السطح. التيار المستمر (DC) والنصف موجي (HWDC) يخترقان أعمق. شدة المجال المطلوبة تعتمد على الطريقة والحجم؛ تحقق بمؤشر مجال بدلاً من الافتراض. التيار الزائد قد يسبب احتراقاً أو دلالات كاذبة.", "Alternating current (AC) is common with yokes and concentrates the field near the surface. Direct current (DC) and half-wave DC penetrate deeper. Required field strength depends on method and size; verify with a field indicator instead of assuming. Excessive current can cause burning or false indications.")
				},
				{
					heading: t("L/D والمغنطة المتبقية", "L/D and residual magnetization"),
					body: t("نسبة الطول إلى القطر تحدد سهولة تمغنط القطعة بالملف. القطع القصيرة السميكة (L/D صغيرة) تحتاج موصلًا مركزياً أو لف كابل. المغنطة المستمرة تُطبق الجسيمات أثناء مرور المجال، والمتبقية بعد إزالته؛ المتبقية تعتمد على الاحتفاظ المغناطيسي للمادة وقد لا تكفي للمواد منخفضة التخلفية.", "The length-to-diameter ratio governs how easily a part is magnetized in a coil. Short, thick parts (low L/D) need a central conductor or cable wrap. Continuous magnetization applies particles while the field is on; residual applies them after it is removed and depends on the material’s retentivity, which may be insufficient.")
				}
			],
			workedExample: {
				prompt: t("قطعة طولها 300 mm وقطرها 50 mm. احسب L/D.", "A part is 300 mm long and 50 mm in diameter. Calculate L/D."),
				solution: t("L/D = 300/50 = 6. القيمة متوسطة؛ قد يكون الملف كافياً لكن التحقق بمؤشر مجال ضروري. القطع ذات L/D الأصغر قد تحتاج موصلًا مركزياً.", "L/D = 300/50 = 6. This is moderate; a coil may be adequate, but field-indicator verification is required. Parts with lower L/D may need a central conductor.")
			},
			exercise: {
				prompt: t("قطعة طولها 200 mm وقطرها 50 mm. احسب L/D وماذا يعني؟", "A part is 200 mm long and 50 mm diameter. Calculate L/D and interpret it."),
				hint: t("L/D = 4.", "L/D = 4."),
				answer: t("L/D = 4، وهي منخفضة نسبياً؛ التمغنط بالملف أقل كفاءة، وقد يلزم موصل مركزي أو لف كابل مع التحقق الميداني.", "L/D = 4, relatively low; coil magnetization is less efficient, so a central conductor or cable wrap may be needed with field verification.")
			},
			quiz: quiz("mt-magnetization-q1", "ما ميزة التيار المستمر في MT؟", "What is an advantage of direct current in MT?", [
				["مجال أعمق من التيار المتردد", "A deeper field than alternating current"],
				["لا يحتاج جسيمات", "It requires no particles"],
				["يعمل على الألومنيوم", "It works on aluminium"],
				["يلغي الحاجة لإزالة المغنطة", "It removes the need for demagnetization"]
			], 0, "DC/HWDC يخترقان أعمق من AC الذي يتركز قرب السطح.", "DC/HWDC penetrates deeper than AC, which concentrates near the surface."),
			quizBank: [quiz("mt-magnetization-q2", "لماذا اتجاه المجال مهم في MT؟", "Why is field direction important in MT?", [
				["لأن أفضل كشف يكون عندما يكون العيب عمودياً تقريباً على المجال", "Because detection is best when flaw is roughly perpendicular to field"],
				["لأن الاتجاه لا يؤثر", "Because direction does not matter"],
				["لأن المجال يذيب العيب", "Because field melts flaw"],
				["لأن اللون يتغير", "Because color changes"]
			], 0, "اتجاه العيب بالنسبة للفيض يحدد التسرب.", "Flaw orientation relative to flux determines leakage.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("mt-magnetization-q3", "ماذا قد يلزم عند فحص اتجاهات عيوب متعددة؟", "What may be needed when flaws may have multiple orientations?", [
				["تمغنط في أكثر من اتجاه حسب الإجراء", "Magnetization in more than one direction per procedure"],
				["اتجاه واحد دائماً يكفي", "One direction is always enough"],
				["إلغاء الفحص", "Cancel inspection"],
				["استخدام PT بدلاً من أي تمغنط", "Use PT instead of any magnetization"]
			], 0, "التغطية الاتجاهية جزء من صلاحية الفحص.", "Directional coverage is part of inspection validity.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-mt-current",
				"nde-mt-ld",
				"nde-mt-continuous",
				"nde-mt-portable"
			],
			prerequisiteLessonIds: ["mt-principles"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-mt-current",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Magnetizing Current.", "Supporting reading: Magnetic Particle — Magnetizing Current.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-ld",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Length to Diameter Ratio.", "Supporting reading: Magnetic Particle — Length to Diameter Ratio.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-continuous",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Continuous and Residual Techniques.", "Supporting reading: Magnetic Particle — Continuous and Residual Techniques.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-portable",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Portable Magnetizing Equipment.", "Supporting reading: Magnetic Particle — Portable Magnetizing Equipment.")
				}
			],
			governance: GOV$2,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_mt"
			},
			textbook: {
				bookId: "book-mt",
				pageNumber: 2
			},
			labId: "pt_mt_darkroom"
		},
		{
			id: "mt-media",
			title: t("الجسيمات والتعليق والحساسية", "Particles, suspension and sensitivity"),
			summary: t("جاف أم رطب؟ فلوري أم مرئي؟", "Dry or wet? Fluorescent or visible?"),
			minutes: 18,
			objectives: [
				t("مقارنة الجسيمات الجافة والرطبة.", "Compare dry and wet particles."),
				t("شرح دور حجم الجسيم وشكلها وتلوينها.", "Explain particle size, shape and colour."),
				t("ضبط تركيز التعليق وتلوثه.", "Control suspension concentration and contamination.")
			],
			sections: [
				{
					heading: t("الجسيمات الجافة", "Dry particles"),
					body: t("تُستخدم جسيمات جافة مع مغنطة مستمرة غالباً، وتناسب الأسطح الخشنة واللحامات الساخنة نسبياً. تحتاج تدفقاً مناسباً وإضاءة جيدة. الجسيمات الدقيقة قد تلتصق بالتجاويف وتسبب ضوضاء؛ الجسيمات الخشنة أقل حساسية.", "Dry particles are often used with continuous magnetization and suit rough surfaces and moderately warm welds. They need suitable flow and good lighting. Fine particles may lodge in crevices and cause noise; coarse particles are less sensitive.")
				},
				{
					heading: t("التعليق الرطب", "Wet suspension"),
					body: t("تُعلَّق الجسيمات في سائل حامل وتُطبق بالرش أو الغمر. الفلوري الرطب شائع للكشف عالي الحساسية تحت UV-A. يجب ضبط التركيز ودرجة الحموضة/القلوية والتلوث وفق المواصفة، لأن التركيز المنخفض يضعف الدلالة والمرتفع يسبب ترسباً وضوضاء.", "Particles are suspended in a carrier liquid and applied by spray or immersion. Fluorescent wet suspension is common for high-sensitivity UV-A inspection. Concentration, pH and contamination must be controlled per specification: low concentration weakens indications, high concentration causes settling and noise.")
				},
				{
					heading: t("الاختيار", "Selection"),
					body: t("الأسطح الخشنة تميل للجسيمات الجافة أو المرئية، والأسطح الناعمة والحرجة للفلوري الرطب. الضوء الأبيض القوي قد يغسل الدلالة الفلورية؛ والضوء الأسود لا يفيد مع الجسيمات غير الفلورية. اختر النظام كوحدة: جسيم + تعليق + إضاءة + مشاهدة.", "Rough surfaces tend toward dry or visible particles; smooth, critical surfaces toward wet fluorescent. Strong white light can wash out a fluorescent indication, and black light does nothing for non-fluorescent particles. Select the system as a unit: particle, suspension, lighting and viewing.")
				}
			],
			workedExample: {
				prompt: t("لحام خشن في ورشة مفتوحة: جاف أم رطب فلوري؟", "A rough weld in an open shop: dry or wet fluorescent?"),
				solution: t("الجاف المرئي عادة أنسب للخشونة والإضاءة المحيطة، مع تمغنط مستمر. الفلوري الرطب يحتاج تعتيم وتحكماً في التركيز. القرار النهائي وفق الإجراء وحساسية القطعة، ويمكن التحقق بكتلة مرجعية.", "Visible dry particles are usually better for roughness and ambient light, with continuous magnetization. Wet fluorescent needs darkness and concentration control. The final choice follows procedure and part sensitivity, verified on a reference block.")
			},
			exercise: {
				prompt: t("لماذا يجب التحقق من تركيز التعليق الرطب؟", "Why must wet-suspension concentration be checked?"),
				hint: t("فكر في الدلالة الضعيفة والترسب.", "Think weak indications and settling."),
				answer: t("التركيز المنخفض يعطي دلالات ضعيفة، والمرتفع يسبب ترسباً وتجمعات كاذبة؛ كلاهما يقلل موثوقية التفسير.", "Low concentration gives weak indications; high concentration causes settling and false clusters; both reduce interpretation reliability.")
			},
			quiz: quiz("mt-media-q1", "ما الذي تحتاجه الجسيمات الفلورية لتظهر؟", "What do fluorescent particles need to be visible?", [
				["ضوء أبيض قوي", "Strong white light"],
				["ضوء UV-A وتعتيم مناسب", "UV-A light and suitable darkening"],
				["تيار متردد فقط", "AC current only"],
				["ماء فقط", "Water only"]
			], 1, "الفلورية تُثار بالضوء فوق البنفسجي وتحتاج ظروف مشاهدة مظلمة.", "Fluorescence is excited by UV-A and needs dark viewing conditions."),
			quizBank: [quiz("mt-media-q2", "ما الفرق العام بين الجسيمات الجافة والرطبة؟", "What is a general difference between dry and wet particles?", [
				["الرطبة غالباً أكثر حساسية للعيوب الدقيقة؛ الجافة مفيدة لبعض العيوب السطحية والظروف", "Wet often more sensitive for fine flaws; dry useful for some surface conditions"],
				["لا يوجد أي فرق", "No difference"],
				["الجافة للإشعاع فقط", "Dry is only for radiation"],
				["الرطبة لا تستخدم في MT", "Wet is not used in MT"]
			], 0, "اختيار الوسط يعتمد على التطبيق والإجراء.", "Media choice depends on application and procedure.", {
				category: "knowledge",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("mt-media-q3", "لماذا يجب التحكم في تركيز وسط الجسيمات الرطبة؟", "Why must wet particle concentration be controlled?", [
				["التركيز الخاطئ قد يسبب خلفية زائدة أو حساسية ضعيفة", "Wrong concentration can cause excess background or poor sensitivity"],
				["لزيادة درجة حرارة السائل", "To increase bath temperature"],
				["لتغيير نفاذية الفولاذ", "To change steel permeability"],
				["لا حاجة للتحكم", "No control needed"]
			], 0, "التحكم في الوسط شرط جودة.", "Bath control is a quality requirement.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-mt-particles",
				"nde-mt-suspension",
				"nde-mt-wet",
				"nde-mt-concentration"
			],
			prerequisiteLessonIds: ["mt-magnetization"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-mt-particles",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Magnetic Particles.", "Supporting reading: Magnetic Particle — Magnetic Particles.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-suspension",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Suspension Liquids.", "Supporting reading: Magnetic Particle — Suspension Liquids.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-wet",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Wet Suspension Inspection.", "Supporting reading: Magnetic Particle — Wet Suspension Inspection.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-concentration",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Particle Concentration and Condition.", "Supporting reading: Magnetic Particle — Particle Concentration and Condition.")
				}
			],
			governance: GOV$2,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_mt"
			},
			textbook: {
				bookId: "book-mt",
				pageNumber: 3
			}
		},
		{
			id: "mt-equipment",
			title: t("المعدات والإضاءة ومؤشرات المجال", "Equipment, lighting and field indicators"),
			summary: t("كيف تتحقق أن المجال كافٍ قبل الحكم؟", "How to verify the field is adequate before judging."),
			minutes: 18,
			objectives: [
				t("اختيار معدات محمولة أو ثابتة حسب العمل.", "Select portable or stationary equipment for the job."),
				t("التحقق من شدة المجال بمؤشر مناسب.", "Verify field strength with a suitable indicator."),
				t("ضبط الإضاءة والتحقق الدوري.", "Set lighting and perform periodic checks.")
			],
			sections: [
				{
					heading: t("المعدات", "Equipment"),
					body: t("المعدات المحمولة تشمل اليوك الكهربائي والمغناطيس الدائم ومصادر التيار للبرود. المعدات الثابتة تشمل مقاعد التمغنط والملفات وأنظمة الرش. يجب التحقق من قدرة المعدات على تحقيق المجال المطلوب، ومن سلامة الكابلات والأرضي والحماية الكهربائية.", "Portable equipment includes electromagnetic yokes, permanent magnets and prod current sources. Stationary equipment includes magnetizing benches, coils and spray systems. Verify that equipment can achieve the required field, and check cables, grounding and electrical protection.")
				},
				{
					heading: t("مؤشرات المجال", "Field indicators"),
					body: t("مؤشر المجال قطعة مرجعية تُظهر اتجاه وكفاية المجال. يُستخدم للتحقق من أن اليوك أو الملف يولد مجالاً كافياً قبل الفحص، وللكشف عن ملفات معطلة أو تلامس ضعيف. لا تعتمد على صوت اليوك أو شدة التيار فقط.", "A field indicator is a reference piece that shows field direction and adequacy. It verifies that a yoke or coil produces enough field before inspection and reveals faulty coils or poor contact. Do not rely only on yoke sound or current setting.")
				},
				{
					heading: t("الإضاءة والفحص الدوري", "Lighting and periodic checks"),
					body: t("الفحص المرئي يحتاج ضوءاً أبيض كافياً، والفلوري يحتاج UV-A بشدة مناسبة وضوءاً محيطاً منخفضاً. تُفحص مصابيح UV دورياً، وتُقاس الشدة عند مسافة العمل. تحقق أيضاً من تركيز الجسيمات وحالة الحوض والأرضي والكابلات وسلامة العدسات.", "Visible inspection needs adequate white light; fluorescent inspection needs suitable UV-A intensity and low ambient light. UV lamps are checked periodically and intensity measured at working distance. Also verify particle concentration, bath condition, grounding, cables and lens condition.")
				}
			],
			workedExample: {
				prompt: t("يوك يعمل بالتيار المتردد ولا يرفع مؤشر المجال عند طرفيه. ما الإجراء؟", "An AC yoke does not lift the field indicator at its poles. What do you do?"),
				solution: t("أوقف الفحص. تحقق من الكابلات والمفتاح والتلامس وسلامة اليوك. لا تزد التيار عشوائياً. استخدم يوكاً آخر أو أعد التحقق وفق الإجراء؛ لا تبدأ الفحص بمعدة غير محققة.", "Stop the inspection. Check cables, switch, contact and yoke condition. Do not increase current arbitrarily. Use another yoke or re-verify per procedure; do not inspect with unverified equipment.")
			},
			exercise: {
				prompt: t("ما وظيفة مؤشر المجال؟", "What is the function of a field indicator?"),
				hint: t("هل يقيس التيار أم يكشف وجود المجال واتجاهه؟", "Does it measure current or reveal field presence and direction?"),
				answer: t("التحقق من وجود المجال واتجاهه وكفايته عند القطب أو على القطعة، وكشف الأعطال أو التلامس الضعيف.", "Verify field presence, direction and adequacy at the pole or on the part, and reveal faults or poor contact.")
			},
			quiz: quiz("mt-equipment-q1", "لماذا نستخدم مؤشر المجال بدلاً من الاعتماد على قيمة التيار فقط؟", "Why use a field indicator instead of relying only on current setting?", [
				["لأن التيار لا يؤثر", "Because current has no effect"],
				["لأن المجال الفعلي يعتمد على الهندسة والتلامس وحالة المعدة", "Because actual field depends on geometry, contact and equipment condition"],
				["لأن المؤشر يقيس الحرارة", "Because the indicator measures temperature"],
				["لأن المؤشر يزيل المغنطة", "Because the indicator demagnetizes"]
			], 1, "نفس التيار قد يعطي مجالاً مختلفاً حسب الدائرة والقطعة؛ المؤشر يتحقق من النتيجة الفعلية.", "The same current can give a different field depending on the circuit and part; the indicator verifies the actual result."),
			quizBank: [quiz("mt-equipment-q2", "ما فائدة قياس شدة المجال/التحقق منه؟", "Why verify magnetic field strength?", [
				["للتأكد من أن المجال كافٍ للكشف دون إفراط غير مبرر", "To ensure field is adequate for detection without unjustified excess"],
				["لتغيير لون الجسيمات", "To change particle color"],
				["لإلغاء المعايرة", "To eliminate calibration"],
				["لزيادة سمك القطعة", "To increase part thickness"]
			], 0, "التحقق من المجال يدعم موثوقية الفحص.", "Field verification supports inspection reliability.", {
				category: "application",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("mt-equipment-q3", "متى يجب إزالة المغنطة؟", "When should demagnetization be performed?", [
				["عندما قد تؤثر المغنطة المتبقية على التشغيل أو الفحوصات اللاحقة أو السلامة", "When residual magnetism may affect operation, later inspections, or safety"],
				["لا حاجة أبداً", "Never needed"],
				["قبل التنظيف فقط", "Only before cleaning"],
				["بعد الطلاء فقط", "Only after painting"]
			], 0, "المغنطة المتبقية قد تكون مشكلة تشغيلية.", "Residual magnetism can be an operational issue.", {
				category: "knowledge",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-mt-portable",
				"nde-mt-stationary",
				"nde-mt-indicators",
				"nde-mt-concentration"
			],
			prerequisiteLessonIds: ["mt-media"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-mt-portable",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Portable Magnetizing Equipment.", "Supporting reading: Magnetic Particle — Portable Magnetizing Equipment.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-stationary",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Stationary Equipment.", "Supporting reading: Magnetic Particle — Stationary Equipment.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-indicators",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Field Indicators.", "Supporting reading: Magnetic Particle — Field Indicators.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-concentration",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Particle Concentration and Condition.", "Supporting reading: Magnetic Particle — Particle Concentration and Condition.")
				}
			],
			governance: GOV$2,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-mt",
				pageNumber: 4
			}
		},
		{
			id: "mt-interpretation",
			title: t("تفسير الدلالات وإزالة المغنطة", "Indication interpretation and demagnetization"),
			summary: t("متى تكون الدلالة عيباً، ومتى تكون أثراً سطحياً؟", "When is an indication a flaw, and when a surface artefact?"),
			minutes: 20,
			objectives: [
				t("تمييز أشكال الدلالات وأسبابها.", "Distinguish indication shapes and causes."),
				t("تحديد الحاجة إلى إزالة المغنطة.", "Determine when demagnetization is required."),
				t("توثيق النتيجة وحدود الطريقة.", "Record the result and method limits.")
			],
			sections: [
				{
					heading: t("أشكال الدلالات", "Indication patterns"),
					body: t("الدلالة الخطية الحادة قد ترتبط بشق، والدلالات المتفرقة الدائرية بمسامية، والدلالة العريضة غير المنتظمة قد تكون أثراً سطحياً. الدلالات الناتجة عن أقطاب المغناطيس أو التلامس تظهر عند نقاط محددة وتختفي بعد إعادة التمغنط أو التنظيف. التفسير يحتاج معرفة الهندسة وتاريخ التصنيع.", "A sharp linear indication may relate to a crack, scattered rounded indications to porosity, and a broad irregular mark to a surface artefact. Magnet or contact poles produce indications at specific points that may disappear after re-magnetization or cleaning. Interpretation needs geometry and manufacturing history.")
				},
				{
					heading: t("إزالة المغنطة", "Demagnetization"),
					body: t("بعد MT قد تبقى القطعة ممغنطة، وقد يؤثر ذلك على اللحام أو القطع المتحركة أو القياسات الحساسة. تُزال المغنطة بتقليل المجال تدريجياً أو استخدام اتجاه/تردد مناسب، وتُتحقق بقيمة منخفضة وفق المواصفة. ليست كل قطعة تحتاج إزالة؛ حدد المتطلب قبل العمل.", "After MT a part may remain magnetized, affecting welding, moving components or sensitive measurements. Demagnetization uses a gradually decreasing field or a suitable direction/frequency and is verified against a specification limit. Not every part requires it; establish the requirement before work.")
				},
				{
					heading: t("الحدود والتوثيق", "Limits and records"),
					body: t("MT سطحي/قريب من السطح فقط، ولا يكشف العيوب الداخلية العميقة. يحتاج مادة فيرومغناطيسية واتجاهاً مناسباً للمجال. السجل يشمل الطريقة والتيار ونوع الجسيمات والتركيز والاتجاه والمؤشر والإضاءة والنتيجة والموقع. «لا دلالة» لا تعني «لا عيب» خارج حدود الطريقة.", "MT is surface/near-surface only and cannot find deep internal flaws. It needs a ferromagnetic material and suitable field direction. The record includes method, current, particle type, concentration, direction, indicator, lighting, result and location. “No indication” does not mean “no flaw” outside the method’s limits.")
				}
			],
			workedExample: {
				prompt: t("دلالة عند نقطة تلامس البرود فقط. هل هي عيب؟", "An indication appears only at a prod contact point. Is it a flaw?"),
				solution: t("قد تكون أثراً من التلامس/الاحتراق. أعد التنظيف والتمغنط بطريقة لا تلامسية، وافحص الموضع المجاور. إذا اختفت، فليست دليلاً على عيب داخلي. إذا بقيت، قيّمها وفق المعيار ووثّقها.", "It may be a contact/burn artefact. Re-clean and magnetize non-contact, then examine the adjacent area. If it disappears, it is not evidence of an internal flaw. If it remains, assess against the criterion and record it.")
			},
			exercise: {
				prompt: t("اذكر حالتين تستدعيان إزالة المغنطة.", "Name two situations requiring demagnetization."),
				hint: t("فكر في اللحام اللاحق والقطع المتحركة والقياسات.", "Think subsequent welding, moving parts and measurements."),
				answer: t("قبل لحام لاحق أو تشغيل قطع متحركة حساسة، وعندما تحدد المواصفة حداً للمغناطيسية المتبقية أو تؤثر على القياس.", "Before subsequent welding or operation of sensitive moving parts, and when a specification sets a residual-magnetism limit or measurements are affected.")
			},
			quiz: quiz("mt-interpretation-q1", "هل «لا دلالة» في MT تعني عدم وجود أي عيب؟", "Does “no indication” in MT mean no flaw exists?", [
				["نعم دائماً", "Always yes"],
				["لا؛ الطريقة محدودة بالسطح والقريب منه وبالمواد الفيرومغناطيسية", "No; the method is limited to surface/near-surface and ferromagnetic materials"],
				["نعم، إذا كان التيار مرتفعاً", "Yes, if current is high"],
				["لا، لأن MT يكشف العيوب الداخلية فقط", "No, because MT only finds internal flaws"]
			], 1, "غياب الدلالة داخل حدود الطريقة لا ينفي وجود عيب خارج هذه الحدود.", "Absence of an indication within method limits does not exclude a flaw outside them."),
			quizBank: [quiz("mt-interpretation-q2", "ما الفرق بين دلالة ذات صلة ودلالة كاذبة في MT؟", "What is the difference between relevant and false indication in MT?", [
				["ذات الصلة مرتبطة بانقطاع؛ الكاذبة بسبب تلوث/خدوش سطح/تراكم جسيمات", "Relevant relates to discontinuity; false due to contamination/scratches/particle buildup"],
				["لا فرق", "No difference"],
				["الكاذبة تعني رفضاً دائماً", "False always means reject"],
				["ذات الصلة تعني قبولاً دائماً", "Relevant always means accept"]
			], 0, "التفسير يحتاج تنظيفاً وفحصاً دقيقاً.", "Interpretation requires cleaning and careful examination.", {
				category: "understanding",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("mt-interpretation-q3", "إذا وجدت دلالة حادة خطية في MT، ماذا تفعل؟", "If you find a sharp linear indication in MT, what should you do?", [
				["تنظيف/إعادة فحص حسب الإجراء وتوثيقها وتقييمها من مؤهل", "Clean/recheck per procedure, document and have qualified evaluation"],
				["طلاؤها مباشرة", "Paint over it immediately"],
				["تجاهلها لأنها جميلة", "Ignore it because it looks sharp"],
				["اعتبارها دائماً خدشاً", "Always call it a scratch"]
			], 0, "الدلالة الخطية الحادة تحتاج تقييماً حذراً.", "Sharp linear indications require careful evaluation.", {
				category: "critical_thinking",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-mt-indications",
				"nde-mt-orientation",
				"nde-mt-continuous",
				"nde-mt-stationary"
			],
			prerequisiteLessonIds: ["mt-equipment"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-mt-indications",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Wet Indication Examples.", "Supporting reading: Magnetic Particle — Wet Indication Examples.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-orientation",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Field Orientation and Flaw Detectability.", "Supporting reading: Magnetic Particle — Field Orientation and Flaw Detectability.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-continuous",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Continuous and Residual Techniques.", "Supporting reading: Magnetic Particle — Continuous and Residual Techniques.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-stationary",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Stationary Equipment.", "Supporting reading: Magnetic Particle — Stationary Equipment.")
				}
			],
			governance: GOV$2,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-mt",
				pageNumber: 5
			}
		}
	],
	standards: [
		"ASME Sec V Art. 7",
		"ASTM E709 / E1444",
		"ISO 9934"
	],
	sourceLanding: "https://www.nde-ed.org/NDETechniques/MagParticle/index.xhtml",
	limits: t("لا يمنح المقرر تأهيل MT ولا يحدد قيم تيار أو تركيز ملزمة. القيم والإجراءات تأتي من مواصفة العقد والكود والإجراء المعتمد والمعدات المستخدمة.", "The course does not qualify an MT inspector or set mandatory current or concentration values. Values and procedures come from the contract specification, code, approved procedure and equipment.")
};
//#endregion
//#region src/data/ndeEd/ut.ts
var UT_GOV = {
	status: "approved",
	technicalReviewerRole: "UT Level III / SME",
	lastUpdatedAt: "2026-11-24",
	lastReviewedAt: "2026-11-24",
	changeLog: ["2026-11-24: Pilot educational audit - added prerequisites, assumptions/limits, reference trace, and expanded quiz bank. Requires SME/Level III technical review before authoritative publication."]
};
var RT_READING = (sourceId, noteAr, noteEn) => ({
	kind: "reading_support",
	sourceId,
	verified: true,
	note: t(noteAr, noteEn)
});
var NORM_PENDING = (title, noteAr, noteEn) => ({
	kind: "normative_standard",
	title,
	verified: false,
	note: t(noteAr, noteEn)
});
var utCourse = {
	id: "nde-ut",
	disciplineId: "conventional_ndt",
	code: "UT",
	level: "level1",
	accent: "#22d3ee",
	title: t("الموجات فوق الصوتية (UT)", "Ultrasonic Testing (UT)"),
	subtitle: t("المبدأ، الحزمة، العرض، المعايرة، اللحام، والتقنيات المتقدمة", "Principle, beam, display, calibration, welds and advanced techniques"),
	description: t("مقرر UT من الفيزياء إلى قرار الفحص: توليد الصوت، شكل الحزمة، عرض A-Scan، معايرة DAC، فحص اللحام بالزاوية، ولمحة عن الغمر وEMAT وPAUT/TOFD. المحتوى أصلي وهيكل الموضوعات متتبع لصفحات nde-ed.org. هذه النسخة خضعت لتدقيق تعليمي أولي وتحتاج مراجعة فنية Level III قبل اعتمادها مرجعاً نهائياً.", "UT from physics to inspection decisions: sound generation, beam shape, A-Scan display, DAC calibration, angle-beam weld inspection, and an outline of immersion, EMAT and PAUT/TOFD. Original content following the nde-ed.org topic structure. This version has undergone an initial educational audit and requires Level III technical review before authoritative publication."),
	prerequisites: t("إكمال phy-waves وphy-impedance، وأساسيات حساب المثلثات.", "Complete phy-waves and phy-impedance, plus basic trigonometry."),
	outcomes: [
		t("حساب الطول الموجي والمنطقة القريبة وزاوية الانتشار.", "Calculate wavelength, near field and beam divergence."),
		t("قراءة A-Scan وضبط البوابة والمعايرة.", "Read an A-Scan and set gates and calibration."),
		t("بناء منحنى DAC واستخدامه في تقييم الإشارة.", "Build and use a DAC curve for signal evaluation."),
		t("تحديد موقع عيب في لحام بحزمة مائلة.", "Locate a weld flaw with an angle beam."),
		t("شرح حدود UT ومتى تُستخدم تقنيات متقدمة.", "Explain UT limits and when advanced techniques apply.")
	],
	lessons: [
		{
			id: "ut-principles",
			title: t("توليد الصوت والنبضة والصدى", "Sound generation, pulse and echo"),
			summary: t("كيف يتحول الجهد الكهربائي إلى صورة داخل المعدن؟", "How an electrical voltage becomes an image inside metal."),
			minutes: 20,
			objectives: [
				t("شرح عمل المسبار الكهروضغطي.", "Explain piezoelectric probe operation."),
				t("ربط التردد بالطول الموجي والحساسية.", "Relate frequency to wavelength and sensitivity."),
				t("تفسير زمن الرحلة والمسار ذهاباً وعودة.", "Interpret time of flight and the round-trip path.")
			],
			sections: [
				{
					heading: t("المسبار", "The probe"),
					body: t("تحتوي البلورة الكهروضغطية على شحنة تتغير عند تشوهها، والعكس. نبضة كهربائية تجعلها تهتز وتولد موجة صوتية، والصدى العائد يجعلها تولد جهداً. المسبار قد يكون طولياً أو مائلاً أو سطحياً حسب التطبيق، والترددات الصناعية عادة بين 0.5 و15 MHz. اختيار نوع المسبار والتردد يتبع إجراء الفحص وخصائص المادة وهدف الفحص.", "A piezoelectric crystal develops charge when strained and deforms when charged. An electrical pulse makes it vibrate and launch sound; a returning echo makes it generate a voltage. Probes may be longitudinal, angle or surface wave, with industrial frequencies typically 0.5–15 MHz. Probe type and frequency selection follow the inspection procedure, material properties and inspection objective.")
				},
				{
					heading: t("زمن الرحلة", "Time of flight"),
					body: t("في pulse-echo يقطع الصوت المسافة إلى العاكس ثم يعود، لذلك t = 2d/v. المسار يعتمد على سرعة المادة ونمط الموجة والحرارة. تأخير المسبار والغطاء الأمامي/الوتد يجب تعويضه في المعايرة. قراءة سمك أو مسار دون تعويض تأخير أو تحقق من السرعة تعطي قراءة منحازة.", "In pulse-echo, sound travels to the reflector and back, so t = 2d/v. Path depends on material velocity, wave mode and temperature. Probe delay and wear plate/wedge delay must be compensated during calibration. A thickness or path reading without delay compensation or velocity verification is biased.")
				},
				{
					heading: t("التردد والاختراق", "Frequency and penetration"),
					body: t("التردد الأعلى يعطي طولاً موجياً أقصر وحساسية أفضل لعيوب صغيرة، لكنه يزيد التوهين والضوضاء في الحبيبات الخشنة. التردد المنخفض أفضل للمواد السميكة أو ذات الحبيبات الكبيرة. اختيار التردد يحدده الإجراء والقطعة، ويجب التحقق منه عملياً على الكتلة المرجعية.", "Higher frequency gives a shorter wavelength and better sensitivity to small flaws, but more attenuation and grain noise. Lower frequency suits thick or coarse-grained materials. Frequency choice is set by procedure and part, and should be verified on the reference block.")
				}
			],
			workedExample: {
				prompt: t("سرعة 5920 m/s وزمن ذهاب وعودة 10 µs. احسب السمك.", "Velocity 5920 m/s and a 10 µs round-trip time. Calculate thickness."),
				solution: t("t = 2d/v ⇒ d = v×t/2 = 5920 × 10×10^-6 / 2 = 0.0296 m = 29.6 mm. لا تنسَ القسمة على 2 أو تعويض تأخير المسبار والتحقق من معايرة السرعة.", "t = 2d/v ⇒ d = v×t/2 = 5920 × 10×10^-6 / 2 = 0.0296 m = 29.6 mm. Do not omit the factor of two, probe-delay compensation, or velocity calibration verification.")
			},
			exercise: {
				prompt: t("نفس السرعة وزمن 20 µs. احسب السمك.", "Same velocity with a 20 µs round trip. Calculate thickness."),
				hint: t("d = v×t/2.", "d = v×t/2."),
				answer: t("d = 5920 × 20×10^-6 / 2 = 0.0592 m = 59.2 mm.", "d = 5920 × 20×10^-6 / 2 = 0.0592 m = 59.2 mm.")
			},
			quiz: quiz("ut-principles-q1", "لماذا نقسم زمن pulse-echo على اثنين عند حساب السمك؟", "Why divide pulse-echo time by two when calculating thickness?", [
				["لتعويض التردد", "To compensate frequency"],
				["لأن الصوت يقطع المسافة ذهاباً وعودة", "Because sound travels the path out and back"],
				["لإلغاء التوهين", "To cancel attenuation"],
				["لأن السرعة تتضاعف", "Because velocity doubles"]
			], 1, "الزمن المقاس يشمل الاتجاهين، والمسافة أحادية الاتجاه.", "Measured time covers both directions; thickness is one way.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}),
			quizBank: [quiz("ut-principles-q2", "ما الأثر المتوقع لرفع تردد المسبار مع بقاء المادة كما هي؟", "What is the expected effect of increasing probe frequency on the same material?", [
				["طول موجي أقصر وحساسية أعلى عادةً للعيوب الصغيرة مع زيادة التوهين", "Shorter wavelength and usually higher sensitivity to small flaws, with increased attenuation"],
				["طول موجي أطول واختراق أقل", "Longer wavelength and less penetration"],
				["لا يتغير شيء طالما السرعة ثابتة", "Nothing changes as long as velocity is constant"],
				["يزداد زمن الرحلة لنفس السمك", "Round-trip time increases for the same thickness"]
			], 0, "زيادة التردد تقلل λ وتزيد الحساسية للعيوب الصغيرة، لكنها قد تزيد التوهين وضوضاء الحبيبات.", "Higher frequency reduces λ and can improve sensitivity to small flaws, but may increase attenuation and grain noise.", {
				category: "understanding",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("ut-principles-q3", "بعد تغيير المسبار، ما الإجراء الصحيح قبل قياس السمك؟", "After changing the probe, what should be done before thickness measurement?", [
				["البدء مباشرة لأن المادة نفسها", "Start immediately because the material is the same"],
				["إعادة المعايرة/التحقق من السرعة وتأخير المسبار حسب الإجراء", "Recalibrate/verify velocity and probe delay per procedure"],
				["رفع الكسب فقط حتى تظهر الإشارة", "Only increase gain until the signal appears"],
				["تغيير وسيط الاقتران يكفي", "Changing couplant is enough"]
			], 1, "تغيير المسبار قد يغير التأخير والاستجابة؛ يجب التحقق من المعايرة قبل القياس.", "Changing the probe can change delay and response; calibration must be verified before measurement.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-ut-principles",
				"nde-ut-piezo",
				"nde-ut-normal"
			],
			prerequisiteLessonIds: ["phy-waves", "phy-impedance"],
			assumptionsAndLimits: [
				t("المعادلات تفترض انتشاراً مستقيماً وسرعة معروفة في مادة متجانسة نسبياً.", "Equations assume straight-line propagation and known velocity in a reasonably homogeneous material."),
				t("القياس يعتمد على معايرة صحيحة وتعويض تأخير المسبار/الوتد.", "Measurement depends on correct calibration and probe/wedge delay compensation."),
				t("اختيار التردد والمسبار يخضع لإجراء الفحص المعتمد، وليس لهذه الأمثلة فقط.", "Probe/frequency selection follows the approved inspection procedure, not only these examples.")
			],
			referenceTrace: [
				RT_READING("nde-ut-principles", "مرجع قراءة داعم لمبدأ pulse-echo.", "Supporting reading for pulse-echo principle."),
				RT_READING("nde-ut-piezo", "مرجع قراءة داعم للمسبار الكهروضغطي.", "Supporting reading for piezoelectric transducers."),
				RT_READING("nde-ut-normal", "مرجع قراءة داعم للفحص بالحزمة العمودية.", "Supporting reading for normal beam inspection."),
				NORM_PENDING("ASME Section V, Article 4 (verify edition)", "مرجع معياري محتمل لتقنية UT؛ يجب التحقق من الإصدار والبند المطبق قبل الاستشهاد.", "Potential normative UT technique reference; verify applicable edition and clause before citation.")
			],
			governance: UT_GOV,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_ut"
			},
			textbook: {
				bookId: "book-ut",
				pageNumber: 1
			},
			labId: "ut_lab"
		},
		{
			id: "ut-beam",
			title: t("الحزمة والمنطقة القريبة والاقتران", "Beam, near field and coupling"),
			summary: t("أين تكون الحساسية أعلى، وكيف تنتشر الحزمة؟", "Where is sensitivity highest, and how does the beam spread?"),
			minutes: 22,
			objectives: [
				t("حساب المنطقة القريبة N.", "Calculate the near field N."),
				t("تقدير زاوية انتشار الحزمة.", "Estimate beam divergence."),
				t("شرح أثر وسيط الاقتران والزاوية.", "Explain couplant and angle effects.")
			],
			sections: [
				{
					heading: t("المنطقة القريبة", "Near field"),
					body: t("في المنطقة القريبة (Fresnel) تتداخل الموجات وتتغير الشدة بشكل معقد، وقد لا يكون تقييم السعة موثوقاً. لبلورة دائرية قطرها D وطول موجي λ: N = D²/(4λ). قطر أكبر أو تردد أعلى يزيد N. تبدأ المنطقة البعيدة بعد N وتكون الحزمة أكثر انتظاماً، لكن الحساب يظل تقريباً يعتمد على افتراضات المسبار والمادة.", "In the near field (Fresnel) waves interfere and intensity varies in a complex way, so amplitude evaluation may be unreliable. For a circular crystal of diameter D and wavelength λ: N = D²/(4λ). A larger crystal or higher frequency increases N. The far field begins beyond N and is more uniform, but the calculation remains an approximation dependent on probe and material assumptions.")
				},
				{
					heading: t("انتشار الحزمة", "Beam spread"),
					body: t("تنحرف الحزمة تدريجياً عن المحور. زاوية نصف الانتشار التقريبية: sin θ ≈ 0.51 λ/D (للبلورة الدائرية). كلما كبر D أو صغر λ ضاقت الحزمة. الحزمة الضيقة تعطي تحديداً أفضل للموقع لكن تغطية أقل لكل تمريرة، لذلك يجب الموازنة بين الحساسية والتغطية وفق الإجراء.", "The beam gradually diverges. Approximate half-angle: sin θ ≈ 0.51 λ/D for a circular crystal. Larger D or smaller λ narrows the beam. A narrow beam localises better but covers less area per pass, so sensitivity and coverage must be balanced per procedure.")
				},
				{
					heading: t("الاقتران والزاوية", "Coupling and angle"),
					body: t("وسيط الاقتران يزيل الفجوة الهوائية. سماكة الوسيط وحالته تؤثران على السعة، ويجب إعادة المعايرة عند تغييره. في الحزمة المائلة، قانون سنيل يحدد زاوية الانكسار: sin θ1/v1 = sin θ2/v2. الزوايا الحرجة تنتج موجات سطحية أو انعكاساً كلياً؛ اختيار الزاوية يجب أن يكون مبنياً على هندسة القطعة والعيب المتوقع والإجراء.", "Couplant removes the air gap. Its thickness and condition affect amplitude, so recalibrate when it changes. For angle beams, Snell’s law sets refraction: sin θ1/v1 = sin θ2/v2. Critical angles produce surface waves or total reflection; angle selection must be based on part geometry, expected flaw orientation and procedure.")
				}
			],
			workedExample: {
				prompt: t("بلورة 10 mm وλ=1.48 mm. احسب N.", "A 10 mm crystal with λ = 1.48 mm. Calculate N."),
				solution: t("N = D²/(4λ) = 100/(4×1.48) = 16.9 mm. تقييم السعة داخل هذه المسافة يحتاج حذراً، وقد يتطلب الإجراء تعويضاً أو ترتيب فحص مناسب.", "N = D²/(4λ) = 100/(4×1.48) = 16.9 mm. Amplitude evaluation within this distance needs care, and the procedure may require compensation or a suitable inspection arrangement.")
			},
			exercise: {
				prompt: t("بنفس البلورة، احسب زاوية نصف الانتشار sin θ ≈ 0.51λ/D.", "With the same crystal, calculate the half-angle sin θ ≈ 0.51λ/D."),
				hint: t("0.51 × 1.48 / 10.", "0.51 × 1.48 / 10."),
				answer: t("sin θ ≈ 0.0755 ⇒ θ ≈ 4.3° لكل جانب.", "sin θ ≈ 0.0755 ⇒ θ ≈ 4.3° per side.")
			},
			quiz: quiz("ut-beam-q1", "ماذا يحدث للمنطقة القريبة N عند زيادة التردد مع ثبات قطر البلورة؟", "What happens to the near field N when frequency increases at fixed crystal diameter?", [
				["تقل", "It decreases"],
				["تزيد", "It increases"],
				["لا تتغير", "It is unchanged"],
				["تصبح صفراً", "It becomes zero"]
			], 1, "λ يقل مع زيادة التردد، وN = D²/(4λ) يزيد.", "λ decreases as frequency rises, so N = D²/(4λ) increases.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}),
			quizBank: [quiz("ut-beam-q2", "لماذا قد تكون مقارنة السعة داخل المنطقة القريبة غير موثوقة؟", "Why can amplitude comparison be unreliable in the near field?", [
				["لأن سرعة الصوت تصبح صفراً", "Because sound velocity becomes zero"],
				["لأن تداخل الموجات يسبب تغيرات معقدة في الشدة", "Because wave interference causes complex intensity variations"],
				["لأن الاقتران لا يعمل في المنطقة القريبة", "Because couplant does not work in the near field"],
				["لأن A-Scan لا يعمل", "Because A-Scan does not work"]
			], 1, "في Fresnel zone تتداخل الموجات فتتغير الشدة موضعياً، لذلك تقييم السعة يحتاج حذراً.", "In the Fresnel zone, interference causes local intensity variations, so amplitude evaluation needs caution.", {
				category: "understanding",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("ut-beam-q3", "ما الخطر العملي لتغيير وسيط الاقتران دون إعادة تحقق؟", "What is the practical risk of changing couplant without re-verification?", [
				["لا خطر لأن الاقتران ليس له تأثير", "No risk because couplant has no effect"],
				["قد تتغير السعة/الاستجابة فتتأثر المقارنة والمعايرة", "Amplitude/response may change, affecting comparison and calibration"],
				["يتغير سمك المادة", "Material thickness changes"],
				["تنعكس الإشارة دائماً بنسبة 100%", "The signal is always reflected 100%"]
			], 1, "الاقتران يؤثر على نقل الطاقة؛ أي تغيير قد يتطلب إعادة تحقق حسب الإجراء.", "Couplant affects energy transfer; changes may require re-verification per procedure.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-ut-beamspread",
				"nde-ut-fields",
				"nde-ut-formulas",
				"nde-ut-couplant"
			],
			prerequisiteLessonIds: ["ut-principles"],
			assumptionsAndLimits: [
				t("معادلات N وانتشار الحزمة هنا تقريبية لبلورة دائرية piston-like.", "Near-field and beam-spread formulas here are approximations for a circular piston-like crystal."),
				t("تأثيرات الهندسة، الحبيبات، عدم التجانس، وسطح الدخول قد تغير سلوك الحزمة فعلياً.", "Geometry, grain structure, inhomogeneity and entry surface can alter real beam behavior."),
				t("اختيار الاقتران والزاوية يجب أن يتبع الإجراء المعتمد والتحقق العملي.", "Couplant and angle selection must follow the approved procedure and practical verification.")
			],
			referenceTrace: [
				RT_READING("nde-ut-beamspread", "مرجع قراءة داعم لانتشار الحزمة.", "Supporting reading for beam spread."),
				RT_READING("nde-ut-fields", "مرجع قراءة داعم للمجال الإشعاعي.", "Supporting reading for radiated fields."),
				RT_READING("nde-ut-formulas", "مرجع قراءة داعم للمعادلات.", "Supporting reading for formulas."),
				RT_READING("nde-ut-couplant", "مرجع قراءة داعم للاقتران.", "Supporting reading for couplant."),
				NORM_PENDING("ASME Section V, Article 4 (verify edition)", "للتحقق من متطلبات المعايرة/الحزمة/الإجراء حسب الإصدار المطبق.", "Verify calibration/beam/procedure requirements against the applicable edition.")
			],
			governance: UT_GOV,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_ut"
			},
			textbook: {
				bookId: "book-ut",
				pageNumber: 2
			}
		},
		{
			id: "ut-presentation",
			title: t("عرض البيانات: A-Scan وB-Scan وC-Scan", "Data presentation: A, B and C scans"),
			summary: t("كيف تقرأ الشاشة قبل أن تثق بالرقم؟", "How to read the screen before trusting the number."),
			minutes: 20,
			objectives: [
				t("تفسير محاور A-Scan والبوابات.", "Interpret A-Scan axes and gates."),
				t("التمييز بين B-Scan وC-Scan.", "Distinguish B-Scan and C-Scan."),
				t("استخدام dB ومقارنة السعة.", "Use dB and amplitude comparison.")
			],
			sections: [
				{
					heading: t("A-Scan", "A-Scan"),
					body: t("A-Scan يعرض السعة مقابل الزمن/المسافة على خط واحد. المحور الأفقي يمثل المسار أو الزمن، والرأسي السعة. البوابة (gate) تحدد نافذة زمنية لالتقاط إشارة وقياسها. إشارة البداية هي النبضة الأولية، وإشارة السطح قد تكون قريبة منها، ثم تأتي إشارات العيوب والظهر. ضبط البوابات والمعايرة يحدد معنى القراءة.", "A-Scan shows amplitude versus time/distance along one line. The horizontal axis is path or time; the vertical is amplitude. A gate defines a time window for capturing and measuring a signal. The initial pulse is at the start, a surface echo may follow, then flaw and back-wall echoes. Gate setup and calibration define what the reading means.")
				},
				{
					heading: t("B-Scan وC-Scan", "B-Scan and C-Scan"),
					body: t("B-Scan يعرض مقطعاً رأسياً (المسافة مقابل العمق) ويظهر امتداد العيب في العمق. C-Scan يعرض خريطة مسقطية للسطح ويظهر توزيع العيوب أفقياً. كلاهما يحتاج ترميز موضع المسبار. الصورة لا تلغي الحاجة إلى معايرة وسرعة صوت صحيحة وتفسير مؤهل.", "B-Scan shows a vertical section (distance versus depth) and reveals flaw extent in depth. C-Scan shows a plan view and reveals lateral distribution. Both require probe position encoding. An image does not remove the need for calibration, correct velocity and qualified interpretation.")
				},
				{
					heading: t("السعة والـ dB", "Amplitude and dB"),
					body: t("تُقارن السعات عادة بالديسيبل: ΔdB = 20 log(A2/A1). مضاعفة السعة تعني +6 dB تقريباً، ونصفها −6 dB. منحنى DAC يعوض تغير السعة مع المسافة، لذا تُقارن الإشارات بعد التصحيح لا قبلها. لا تقارن ارتفاع شاشة من أجهزة مختلفة دون معايرة، ولا تحول فرق dB مباشرة إلى حجم عيب دون طريقة تقييم معتمدة.", "Amplitudes are commonly compared in decibels: ΔdB = 20 log(A2/A1). Doubling amplitude is about +6 dB; halving is −6 dB. A DAC curve compensates amplitude change with distance, so signals are compared after correction, not before. Do not compare screen heights from different instruments without calibration, and do not convert dB difference directly to flaw size without an approved evaluation method.")
				}
			],
			workedExample: {
				prompt: t("إشارة 80% وأخرى 40% على نفس المعايرة. ما فرق dB؟", "Signals of 80% and 40% on the same calibration. What is the dB difference?"),
				solution: t("ΔdB = 20 log(80/40) = 20 log 2 ≈ 6 dB. الأولى أعلى بـ6 dB، وليست «ضعف العيب» بالضرورة؛ السعة تعتمد على الحجم والاتجاه والمسافة والعاكسية.", "ΔdB = 20 log(80/40) = 20 log 2 ≈ 6 dB. The first is 6 dB higher, not necessarily twice the flaw size; amplitude depends on size, orientation, distance and reflectivity.")
			},
			exercise: {
				prompt: t("إشارة 60% وأخرى 120% (بعد التصحيح). ما فرق dB؟", "Signals of 60% and 120% after correction. What is the dB difference?"),
				hint: t("20 log(120/60) = 20 log 2.", "20 log(120/60) = 20 log 2."),
				answer: t("نحو 6 dB، لأن النسبة 2:1.", "About 6 dB, because the ratio is 2:1.")
			},
			quiz: quiz("ut-presentation-q1", "ماذا يمثل المحور الأفقي في A-Scan؟", "What does the horizontal axis of an A-Scan represent?", [
				["السعة", "Amplitude"],
				["الزمن أو المسار", "Time or path"],
				["التردد", "Frequency"],
				["درجة الحرارة", "Temperature"]
			], 1, "A-Scan يرسم السعة رأسياً مقابل الزمن/المسافة أفقياً.", "A-Scan plots amplitude vertically against time/distance horizontally.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}),
			quizBank: [quiz("ut-presentation-q2", "إشارتان على نفس الإعداد: الأولى 40% والثانية 20%. ما الفرق التقريبي؟", "Two signals on the same setup: 40% and 20%. What is the approximate difference?", [
				["+6 dB", "+6 dB"],
				["-6 dB", "-6 dB"],
				["+20 dB", "+20 dB"],
				["0 dB", "0 dB"]
			], 1, "النسبة 20/40 = 0.5، و20 log(0.5) ≈ -6 dB.", "Ratio 20/40 = 0.5, and 20 log(0.5) ≈ -6 dB.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("ut-presentation-q3", "لماذا لا تكفي صورة C-Scan وحدها لاتخاذ قرار قبول نهائي؟", "Why is a C-Scan image alone insufficient for a final acceptance decision?", [
				["لأن C-Scan لا يمكن عرضها على الكمبيوتر", "Because C-Scan cannot be displayed on a computer"],
				["لأن القرار يحتاج معايرة صحيحة، تفسير مؤهل، ومعيار قبول/إجراء معتمد", "Because the decision needs correct calibration, qualified interpretation, and an approved acceptance criterion/procedure"],
				["لأن C-Scan يلغي الحاجة للمعايرة", "Because C-Scan removes the need for calibration"],
				["لأن جميع إشارات C-Scan هي عيوب مرفوضة", "Because all C-Scan signals are rejectable defects"]
			], 1, "العرض المرئي أداة تفسير؛ قرار القبول يحتاج سياق معايرة وإجراء وكود ومؤهل.", "A visual display is an interpretation tool; acceptance needs calibration context, procedure/code and qualified personnel.", {
				category: "critical_thinking",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-ut-presentation",
				"nde-ut-dac",
				"nde-ut-normal"
			],
			prerequisiteLessonIds: ["ut-principles"],
			assumptionsAndLimits: [
				t("مقارنات dB صالحة فقط ضمن نفس الإعداد/المعايرة أو بعد تصحيح مناسب.", "dB comparisons are valid only within the same setup/calibration or after appropriate correction."),
				t("فرق السعة ليس قياساً مباشراً لحجم العيب.", "Amplitude difference is not a direct flaw-size measurement."),
				t("العروض B/C تحتاج ترميز موضع ومعايرة صحيحة.", "B/C-scan displays require position encoding and correct calibration.")
			],
			referenceTrace: [
				RT_READING("nde-ut-presentation", "مرجع قراءة داعم لعروض A/B/C.", "Supporting reading for A/B/C-scan presentation."),
				RT_READING("nde-ut-dac", "مرجع قراءة داعم لمقارنة السعة بعد التصحيح.", "Supporting reading for corrected amplitude comparison."),
				NORM_PENDING("ASME Section V, Article 4 (verify edition)", "تحقق من متطلبات التسجيل والعرض حسب الإصدار والإجراء.", "Verify recording/display requirements against applicable edition and procedure.")
			],
			governance: UT_GOV,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-ut",
				pageNumber: 3
			},
			labId: "ut_lab"
		},
		{
			id: "ut-calibration",
			title: t("المعايرة ومنحنى DAC", "Calibration and the DAC curve"),
			summary: t("كيف تجعل السعة قابلة للمقارنة؟", "How to make amplitude comparable."),
			minutes: 22,
			objectives: [
				t("شرح خطوات المعايرة بالكتل المرجعية.", "Explain calibration with reference blocks."),
				t("بناء DAC من عاكسات معروفة.", "Build a DAC from known reflectors."),
				t("تحديد المنطقة الميتة والدقة وحدود استخدام DAC.", "Identify dead zone, resolution and DAC use limits.")
			],
			sections: [
				{
					heading: t("المعايرة", "Calibration"),
					body: t("المعايرة تضبط سرعة الصوت وتأخير المسبار والمدى قبل الفحص. تُستخدم كتلة مرجعية بمادة وحالة سطح قريبة من القطعة قدر الإمكان. المعايرة ليست «ضبط الصفر» فقط؛ تشمل التحقق من الدقة، الخطية، المنطقة الميتة، الدقة المحورية، والتكرارية حسب الإجراء. تُعاد أو يُتحقق منها عند تغيير المسبار، الكابل، الوتد، الوسيط، الجهاز، أو أي إعداد مؤثر.", "Calibration sets velocity, probe delay and range before inspection. A reference block with material and surface condition as close as practical to the part is used. Calibration is not just zeroing; it includes verifying accuracy, linearity, dead zone, resolution and repeatability as required by procedure. Recalibrate or verify when probe, cable, wedge, couplant, instrument or any influencing setting changes.")
				},
				{
					heading: t("منحنى DAC", "DAC curve"),
					body: t("السعة المنعكسة من عاكس مرجعي مماثل تقل مع زيادة المسافة بسبب الانتشار والتوهين. يربط DAC السعة بالمسافة لعاكسات مرجعية معروفة، ويُستخدم كخط أساس للمقارنة. تُقيّم إشارة العيب بالنسبة لمنحنى DAC (مثلاً +6 dB أو −6 dB) ضمن نفس الإعداد. DAC ليس وحيداً دائماً: قد يستخدم الإجراء TCG أو DGS أو طرق تقييم أخرى. يجب توثيق نوع العاكس المرجعي، الكتلة، الإعدادات، وأي تصحيحات مطلوبة.", "Echo amplitude from a similar reference reflector falls with distance because of beam spread and attenuation. A DAC links amplitude to distance for known reference reflectors and provides a comparison baseline. A flaw signal is evaluated relative to DAC (for example +6 dB or −6 dB) within the same setup. DAC is not always the only method: procedures may use TCG, DGS or other evaluation methods. Document reflector type, block, settings and any required corrections.")
				},
				{
					heading: t("المنطقة الميتة والدقة وحدود القرار", "Dead zone, resolution and decision limits"),
					body: t("المنطقة الميتة هي المسافة بعد النبضة الأولية التي لا يمكن فيها تمييز إشارة قريبة. تزداد مع النبضة الطويلة والتردد المنخفض. الدقة هي القدرة على فصل إشارتين متقاربتين. العيوب القريبة من السطح قد تحتاج مسبار تأخير، حزمة مزدوجة، أو تقنية أخرى. الأهم: قراءة بالنسبة لـ DAC ليست قرار قبول/رفض؛ قرار القبول يتبع الكود/الإجراء المعتمد وسياق العيب.", "The dead zone is the distance after the initial pulse where a nearby echo cannot be resolved. It increases with long pulses and lower frequency. Resolution is the ability to separate two close echoes. Near-surface flaws may need a delay-line, dual-element probe, or another technique. Critically: a DAC-relative reading is not an accept/reject decision; acceptance follows the approved code/procedure and flaw context.")
				}
			],
			workedExample: {
				prompt: t("إشارة عيب 50% ومنحنى DAC عند 25% لنفس المسافة. ما القراءة؟", "A flaw signal is 50% and DAC is 25% at the same distance. What is the reading?"),
				solution: t("النسبة 2:1 تعني +6 dB فوق DAC تقريباً (20 log 2). سجّل «+6 dB relative to DAC» مع المسافة، الإعداد، ونوع العاكس المرجعي. لا تحوّل ذلك إلى قبول/رفض دون معيار الكود/الإجراء المعتمد.", "A 2:1 ratio is about +6 dB above DAC (20 log 2). Record “+6 dB relative to DAC” with distance, setup, and reference reflector type. Do not convert that into accept/reject without the approved code/procedure criterion.")
			},
			exercise: {
				prompt: t("إشارة 100% وDAC 50%. ما الفرق dB؟", "A 100% signal with DAC at 50%. What is the dB difference?"),
				hint: t("20 log(100/50).", "20 log(100/50)."),
				answer: t("+6 dB فوق DAC.", "+6 dB above DAC.")
			},
			quiz: quiz("ut-calibration-q1", "لماذا لا تُقارن السعة المطلقة بين أعماق مختلفة؟", "Why is absolute amplitude not compared across different depths?", [
				["لأن التردد يتغير تلقائياً", "Because frequency changes automatically"],
				["لأن السعة تقل مع المسافة بسبب الانتشار والتوهين", "Because amplitude falls with distance due to spread and attenuation"],
				["لأن الشاشة لا تعرض السعة", "Because the screen does not show amplitude"],
				["لأن العيب يتغير حجمه", "Because the flaw changes size"]
			], 1, "DAC يعوض هذا التغير لتصبح المقارنة ذات معنى.", "DAC compensates this change so comparison is meaningful.", {
				category: "understanding",
				difficulty: "easy",
				reviewStatus: "approved"
			}),
			quizBank: [
				quiz("ut-calibration-q2", "أي إجراء مطلوب بعد تغيير الوتد أو الكابل أو وسيط الاقتران؟", "Which action is required after changing wedge, cable or couplant?", [
					["لا شيء إذا كانت الإشارة مرئية", "Nothing if the signal is visible"],
					["إعادة تحقق/معايرة حسب الإجراء قبل الاستمرار", "Re-verify/recalibrate per procedure before continuing"],
					["زيادة الكسب فقط", "Only increase gain"],
					["تغيير لون الشاشة", "Change screen color"]
				], 1, "أي تغيير مؤثر قد يغير الاستجابة أو المسار؛ يجب التحقق قبل تسجيل قرارات فحص.", "Influencing changes can alter response/path; verification is needed before recording inspection decisions.", {
					category: "application",
					difficulty: "medium",
					reviewStatus: "approved"
				}),
				quiz("ut-calibration-q3", "إشارة مسجلة عند +6 dB DAC. ما العبارة الأدق؟", "A signal is recorded at +6 dB DAC. Which statement is most accurate?", [
					["العيب مرفوض تلقائياً", "The flaw is automatically rejectable"],
					["القطعة مقبولة لأن DAC تم بناؤه", "The part is accepted because DAC was built"],
					["السعة أعلى من مرجع DAC بنفس الإعداد؛ قرار القبول يحتاج الكود/الإجراء المعتمد", "Amplitude is above DAC reference in the same setup; acceptance needs approved code/procedure"],
					["قياس +6 dB يعني أن طول العيب 6 مم", "A +6 dB reading means flaw length is 6 mm"]
				], 2, "قراءة DAC تصف السعة بالنسبة لمرجع؛ القبول/الرفض قرار كودي/إجرائي منفصل.", "A DAC reading describes amplitude relative to a reference; accept/reject is a separate code/procedure decision.", {
					category: "critical_thinking",
					difficulty: "hard",
					reviewStatus: "approved"
				}),
				quiz("ut-calibration-q4", "متى قد يكون DAC غير كافٍ وحده؟", "When might DAC alone be insufficient?", [
					["عندما نحتاج تعويض كسب متغير مع الزمن/العمق أو طريقة تقييم أخرى حسب الإجراء", "When time/depth gain compensation or another evaluation method is required by procedure"],
					["عندما تكون المادة معدنية", "When the material is metal"],
					["عندما يكون المسبار 5 MHz", "When the probe is 5 MHz"],
					["دائماً DAC يكفي لكل الحالات", "DAC is always sufficient for all cases"]
				], 0, "بعض الإجراءات تستخدم TCG/DGS أو متطلبات خاصة؛ اختيار الطريقة يتبع الإجراء والمعيار المطبق.", "Some procedures use TCG/DGS or special requirements; method selection follows the procedure and applicable standard.", {
					category: "understanding",
					difficulty: "medium",
					reviewStatus: "approved"
				})
			],
			sources: [
				"nde-ut-calibration",
				"nde-ut-dac",
				"nde-ut-formulas"
			],
			prerequisiteLessonIds: ["ut-principles", "ut-presentation"],
			assumptionsAndLimits: [
				t("أمثلة DAC هنا تعليمية ولا تمثل منحنى قبول كودي.", "DAC examples here are educational and do not represent a code acceptance curve."),
				t("يجب توثيق نوع العاكس المرجعي والكتلة والإعدادات وأي تصحيحات نقل/سطح مطلوبة بالإجراء.", "Reference reflector type, block, settings and any required transfer/surface corrections must be documented per procedure."),
				t("قراءة فوق/تحت DAC ليست قرار قبول أو رفض.", "A reading above/below DAC is not an accept/reject decision."),
				t("قرب العيب من السطح قد يتأثر بالمنطقة الميتة ويحتاج تقنية مناسبة.", "Near-surface flaws may be affected by dead zone and need an appropriate technique.")
			],
			referenceTrace: [
				RT_READING("nde-ut-calibration", "مرجع قراءة داعم للمعايرة.", "Supporting reading for calibration."),
				RT_READING("nde-ut-dac", "مرجع قراءة داعم لمنحنى DAC.", "Supporting reading for DAC curve."),
				RT_READING("nde-ut-formulas", "مرجع قراءة داعم للعلاقات الرياضية.", "Supporting reading for mathematical relations."),
				NORM_PENDING("ASME Section V, Article 4 (verify edition)", "تحقق من متطلبات الكتل المرجعية، DAC/TCG، والتحقق الدوري حسب الإصدار المطبق.", "Verify reference block, DAC/TCG and periodic verification requirements against the applicable edition.")
			],
			governance: UT_GOV,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-ut",
				pageNumber: 4
			},
			labId: "ut_lab"
		},
		{
			id: "ut-welds",
			title: t("فحص اللحام بالحزمة المائلة", "Angle-beam weld inspection"),
			summary: t("كيف تحدد موقع العيب من مسار الصوت؟", "How to locate a flaw from the sound path."),
			minutes: 24,
			objectives: [
				t("تطبيق قانون سنيل لاختيار الزاوية.", "Apply Snell’s law to select the angle."),
				t("حساب المسار والعمق والمسافة السطحية.", "Calculate path, depth and surface distance."),
				t("شرح أنماط المسح وتغطية منطقة اللحام.", "Explain scanning patterns and weld coverage.")
			],
			sections: [
				{
					heading: t("الزاوية والوضع", "Angle and setup"),
					body: t("تُستخدم حزمة قصية بزاوية 45° أو 60° أو 70° غالباً. يجب أن تكون الحزمة موجهة للكشف عن العيب المتوقع، وأن تغطي منطقة اللحام والمنطقة المتأثرة حرارياً. يحدد الإجراء والكود زوايا ومسافات وعواكس مرجعية. قبل المسح يجب التحقق من نقطة الخروج، زاوية الحزمة، معايرة المدى، والحساسية.", "A shear beam at 45°, 60° or 70° is common. The beam should be oriented to detect the expected flaw and cover the weld and heat-affected zone. Procedure and code define angles, distances and reference reflectors. Before scanning, verify exit point, beam angle, range calibration and sensitivity.")
				},
				{
					heading: t("حساب الموقع", "Location calculation"),
					body: t("لنفترض سماكة T وسطحين متوازيين وانتشار مستقيم: مسار نصف القفزة إلى الخلفية S = T / cos θ، والمسافة السطحية x = T tan θ. لقفزة كاملة S = 2T/cos θ و x = 2T tan θ. لإشارة عند مسار صوت Sᵢ داخل القفزة الأولى، العمق التقريبي d = Sᵢ cos θ والمسافة السطحية = Sᵢ sin θ (مع مراعاة أي نصف قفزة). هذه علاقات مبسطة؛ يجب تأكيدها برسم skip chart والتحقق العملي.", "Assuming thickness T, parallel surfaces and straight propagation: half-skip path to backwall S = T / cos θ, surface distance x = T tan θ. Full skip: S = 2T/cos θ, x = 2T tan θ. For an echo at sound path Sᵢ in the first leg, approximate depth d = Sᵢ cos θ and surface distance = Sᵢ sin θ (accounting for leg). These are simplified relations; confirm with a skip chart and practical verification.")
				},
				{
					heading: t("المسح والتغطية", "Scanning and coverage"),
					body: t("يشمل المسح الحركة على طول اللحام وعبره، مع اتجاهات متقابلة وزوايا مناسبة. يلزم تداخل كافٍ بين التمريرات لتغطية الحجم. العيوب الاتجاهية قد تظهر في اتجاه واحد فقط. يجب تمييز إشارات الهندسة (جذر، تاج، Hi-Lo، لحام خلفي) من إشارات العيوب باستخدام الرسم، الموقع، الحركة، وتأكيد من اتجاهات أخرى.", "Scanning includes movement along and across the weld with opposing directions and suitable angles. Sufficient overlap between passes is needed for volumetric coverage. Oriented flaws may appear in only one direction. Geometry echoes (root, cap, Hi-Lo, backing) must be distinguished from flaws using drawing, position, movement and confirmation from other directions.")
				}
			],
			workedExample: {
				prompt: t("سماكة 20 mm، زاوية 45°. احسب مسار نصف القفزة والمسافة السطحية.", "Thickness 20 mm, angle 45°. Calculate half-skip path and surface distance."),
				solution: t("S = 20/cos45° = 28.3 mm. x = 20×tan45° = 20 mm. القفزة الكاملة تعطي 56.6 mm و40 mm. إذا ظهرت الإشارة عند 28.3 mm وكانت على القفزة الأولى فقد تتوافق مع عمق قريب من 20 mm (مثل جذر)، لكن يجب تأكيد طبيعة الإشارة بالحركة والاتجاهات الأخرى.", "S = 20/cos45° = 28.3 mm. x = 20×tan45° = 20 mm. A full skip gives 56.6 mm and 40 mm. An echo at 28.3 mm on the first leg may correspond to near 20 mm depth (e.g. root), but signal character must be confirmed by movement and other directions.")
			},
			exercise: {
				prompt: t("زاوية 60° وسماكة 20 mm. احسب مسار نصف القفزة.", "Angle 60°, thickness 20 mm. Calculate the half-skip path."),
				hint: t("cos60° = 0.5.", "cos60° = 0.5."),
				answer: t("S = 20/0.5 = 40 mm، والمسافة السطحية 20×tan60° ≈ 34.6 mm.", "S = 20/0.5 = 40 mm, and surface distance 20×tan60° ≈ 34.6 mm.")
			},
			quiz: quiz("ut-welds-q1", "لماذا تُستخدم زوايا متعددة في فحص اللحام؟", "Why are multiple angles used in weld inspection?", [
				["لأن الصوت يتوقف عند 45°", "Because sound stops at 45°"],
				["للكشف عن عيوب باتجاهات وأعماق مختلفة", "To detect flaws at different orientations and depths"],
				["لتغيير سرعة الصوت", "To change sound velocity"],
				["لإلغاء الحاجة للمعايرة", "To remove the need for calibration"]
			], 1, "اتجاه العيب وعمقه يحددان الزاوية والمسار المناسبين؛ زاوية واحدة لا تغطي كل الحالات.", "Flaw orientation and depth determine suitable angle and path; one angle cannot cover everything.", {
				category: "understanding",
				difficulty: "easy",
				reviewStatus: "approved"
			}),
			quizBank: [quiz("ut-welds-q2", "إشارة تظهر عند مسار الصوت المتوقع لجذر اللحام. ما الخطوة الصحيحة التالية؟", "An echo appears at the expected root sound path. What is the next correct step?", [
				["تسجيلها كعيب رفض فوراً", "Record it immediately as a rejectable flaw"],
				["تجاهلها لأنها دائماً هندسة", "Ignore it because it is always geometry"],
				["تأكيد طبيعتها بالحركة، الاتجاه، الطول، والمقارنة مع رسم الوصلة", "Confirm its nature by movement, direction, length and comparison with weld drawing"],
				["رفع الكسب حتى تختفي", "Increase gain until it disappears"]
			], 2, "إشارات الجذر قد تكون هندسية أو عيباً؛ يجب تأكيدها قبل التصنيف.", "Root signals may be geometry or flaws; they must be characterized before classification.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("ut-welds-q3", "ما الافتراض الأساسي في حسابات skip المبسطة؟", "What is a key assumption in simplified skip calculations?", [
				["سطوح متوازية وانتشار مستقيم وسرعة معروفة", "Parallel surfaces, straight propagation and known velocity"],
				["أن جميع العيوب كروية", "All flaws are spherical"],
				["أن الكسب لا يؤثر", "Gain has no effect"],
				["أن الاقتران غير مطلوب", "Couplant is not required"]
			], 0, "تغير الهندسة أو السطح أو السرعة يغير المسار الفعلي ويستلزم حذراً.", "Changes in geometry, surface or velocity change the actual path and require caution.", {
				category: "knowledge",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-ut-angle1",
				"nde-ut-angle2",
				"nde-ut-weldments"
			],
			prerequisiteLessonIds: ["ut-beam", "ut-calibration"],
			assumptionsAndLimits: [
				t("حسابات skip المبسطة تفترض سماكة ثابتة، سطوح متوازية، وانتشار مستقيم.", "Simplified skip calculations assume constant thickness, parallel surfaces and straight propagation."),
				t("يجب التحقق من exit point/زاوية الحزمة/المعايرة قبل المسح.", "Exit point, beam angle and calibration must be verified before scanning."),
				t("تمييز إشارة الهندسة عن العيب يتطلب تحليل حركة وإتجاهات متعددة، وليس السعة وحدها.", "Distinguishing geometry from flaw signals requires movement/direction analysis, not amplitude alone.")
			],
			referenceTrace: [
				RT_READING("nde-ut-angle1", "مرجع قراءة داعم للحزمة المائلة وقانون سنيل.", "Supporting reading for angle beam and Snell’s law."),
				RT_READING("nde-ut-angle2", "مرجع قراءة داعم لحساب الموقع.", "Supporting reading for flaw location calculation."),
				RT_READING("nde-ut-weldments", "مرجع قراءة داعم لفحص اللحامات.", "Supporting reading for weld inspection."),
				NORM_PENDING("ISO 17640 / AWS D1.1 / ASME Section V Article 4 (verify editions)", "المعيار المطبق يعتمد على العقد والإجراء؛ تحقق من الإصدار والنطاق قبل أي استشهاد.", "Applicable standard depends on contract/procedure; verify edition and scope before citation.")
			],
			governance: UT_GOV,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-ut",
				pageNumber: 5
			},
			labId: "ut_lab"
		},
		{
			id: "ut-advanced",
			title: t("الغمر وEMAT وPAUT/TOFD", "Immersion, EMAT and PAUT/TOFD"),
			summary: t("ما الذي تضيفه التقنيات المتقدمة وما حدودها؟", "What advanced techniques add and where they stop."),
			minutes: 22,
			objectives: [
				t("شرح مبدأ الفحص بالغمر.", "Explain immersion testing."),
				t("تحديد مزايا EMAT وحدوده.", "Identify EMAT advantages and limits."),
				t("تمييز PAUT وTOFD عن UT التقليدي.", "Distinguish PAUT and TOFD from conventional UT.")
			],
			sections: [
				{
					heading: t("الغمر", "Immersion"),
					body: t("في الفحص بالغمر يكون المسبار والمعدة داخل سائل، ويُستخدم الماء غالباً كوسيط. يسمح ذلك بمسح آلي وتركيز جيد وزوايا متعددة، ويناسب القطع المعقدة والإنتاج الكبير. يحتاج التحكم في المسافة والزاوية ونظافة الماء وفقاعات الهواء التي تشوش الإشارة، كما يحتاج إعداد معايرة مناسب لمسار الماء/المعدن.", "In immersion testing the probe and part are in a liquid, often water. This enables automated scanning, good focusing and multiple angles, suitable for complex parts and production. It needs control of distance, angle and water cleanliness, since bubbles scatter the signal, and requires calibration setup appropriate for the water/metal path.")
				},
				{
					heading: t("EMAT", "EMAT"),
					body: t("محولات EMAT تولد الصوت كهرومغناطيسياً في السطح، ولا تحتاج وسيط اقتران سائلاً. تناسب الأسطح الساخنة أو الخشنة أو البعيدة، لكنها أقل كفاءة وقد تحتاج طاقة أعلى، وتعمل فقط على مواد موصلة/مغناطيسية حسب التصميم. لا تغني عن المعايرة والتحقق، وقد تكون الحساسية محدودة مقارنة بتقنيات تلامسية معينة.", "EMATs generate sound electromagnetically at the surface and need no fluid couplant. They suit hot, rough or remote surfaces, but are less efficient, may need higher power, and work only on conductive/magnetic materials depending on design. They do not replace calibration and verification, and sensitivity may be limited compared with some contact techniques.")
				},
				{
					heading: t("PAUT وTOFD", "PAUT and TOFD"),
					body: t("PAUT يستخدم مصفوفة عناصر ويوجه الحزمة إلكترونياً لتغطية زوايا ومسارات متعددة، ويحتاج معايرة، focal laws، ترميز موضع، وبرامج تحليل وإجراء مؤهل. TOFD يعتمد على حيود أطراف العيب ويستخدم غالباً لتقدير الارتفاع، لكنه حساس للهندسة ويحتاج إعداداً خاصاً وله حدود قرب السطح/الظهر (dead zones) تتطلب تقنيات مكملة حسب الإجراء. كلاهما ليس «تصويراً مباشراً» ولا يلغي الحاجة إلى إجراء مؤهل ومراجع مؤهل.", "PAUT uses an element array and steers the beam electronically for multiple angles and paths, requiring calibration, focal laws, position encoding, analysis software and a qualified procedure. TOFD uses tip diffraction and is often used for height sizing, but is sensitive to geometry, needs specific setup, and has near-surface/back-wall dead-zone limitations that may require complementary techniques per procedure. Neither is direct imaging, and neither removes the need for a qualified procedure and qualified personnel.")
				}
			],
			workedExample: {
				prompt: t("سطح ساخن 300°C ولا يمكن استخدام وسيط سائل. ما الخيار؟", "A 300°C surface prevents liquid couplant. What option?"),
				solution: t("قد يكون EMAT مناسباً إن كانت المادة موصلة/مغناطيسية وكان التصميم يتحمل الحرارة، مع التحقق من الحساسية والإجراء. البديل قد يكون فحصاً بصرياً أو تقنية غير تلامسية أخرى وفق الإجراء؛ لا تفترض أن EMAT يحل كل الحالات.", "EMAT may suit if the material is conductive/magnetic and the design tolerates heat, with sensitivity verification and procedure control. Alternatives may be visual or another non-contact technique per procedure; do not assume EMAT solves every case.")
			},
			exercise: {
				prompt: t("اذكر ميزة واحدة وحداً واحداً لـ EMAT.", "Name one advantage and one limit of EMAT."),
				hint: t("لا يحتاج وسيطاً؛ كفاءته منخفضة.", "No couplant; lower efficiency."),
				answer: t("ميزة: لا يحتاج اقتراناً سائلاً ويعمل على أسطح ساخنة/خشنة. حد: كفاءة أقل، يحتاج مادة مناسبة وطاقة أعلى، ولا يناسب كل الأشكال.", "Advantage: no liquid couplant and works on hot/rough surfaces. Limit: lower efficiency, needs suitable material and higher power, and not all geometries.")
			},
			quiz: quiz("ut-advanced-q1", "أي عبارة صحيحة عن PAUT؟", "Which statement about PAUT is correct?", [
				["لا يحتاج معايرة", "It needs no calibration"],
				["يوجه الحزمة إلكترونياً ويحتاج إجراءً مؤهلاً", "It steers the beam electronically and needs a qualified procedure"],
				["يعمل فقط على الألومنيوم", "It works only on aluminium"],
				["يغني عن تحليل الإشارة", "It removes the need for signal analysis"]
			], 1, "PAUT تقنية متقدمة تحتاج معايرة وبرامج وإجراءً وتحليلاً، وليست بديلاً عن التأهيل.", "PAUT is advanced and needs calibration, software, procedure and analysis; it is not a substitute for qualification.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}),
			quizBank: [quiz("ut-advanced-q2", "ما أحد حدود TOFD التي يجب أن يعرفها المتعلم؟", "What is one TOFD limitation a learner should know?", [
				["لا يمكن استخدامه على المعادن", "It cannot be used on metals"],
				["له مناطق عمياء قرب السطح والخلفية وقد يحتاج تقنية مكملة", "It has near-surface/back-wall dead zones and may need complementary technique"],
				["لا يحتاج أي إعداد", "It needs no setup"],
				["يعطي دائماً قرار قبول تلقائي", "It always gives automatic acceptance"]
			], 1, "TOFD قوي في تقدير الارتفاع في حالات مناسبة، لكن dead zones والهندسة تحد من تغطيته.", "TOFD is strong for height sizing in suitable cases, but dead zones and geometry limit coverage.", {
				category: "understanding",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("ut-advanced-q3", "متى تختار تقنية متقدمة بدلاً من UT تقليدي؟", "When should an advanced technique be chosen over conventional UT?", [
				["دائماً، لأنها أحدث", "Always, because it is newer"],
				["عندما توفر تغطية/قدرة تقييم مطلوبة بالإجراء وتكون القيود مقبولة ومؤهلة", "When it provides required coverage/evaluation capability, with acceptable and qualified limitations per procedure"],
				["عندما لا يوجد إجراء", "When there is no procedure"],
				["لإلغاء الحاجة للمعايرة", "To eliminate calibration"]
			], 1, "اختيار التقنية قرار هندسي/إجرائي يعتمد على الهدف، الهندسة، القيود، والتأهيل.", "Technique selection is an engineering/procedural decision based on objective, geometry, limitations and qualification.", {
				category: "critical_thinking",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-ut-immersion",
				"nde-ut-emat",
				"nde-ut-presentation"
			],
			prerequisiteLessonIds: ["ut-welds"],
			assumptionsAndLimits: [
				t("هذا الدرس توعية تقنية متقدمة وليس تأهيلاً PAUT/TOFD/EMAT.", "This lesson is advanced-tech awareness, not PAUT/TOFD/EMAT qualification."),
				t("TOFD له dead zones قرب السطح والخلفية؛ PAUT يحتاج focal laws وترميز وتحليل مؤهل.", "TOFD has near-surface/back-wall dead zones; PAUT needs focal laws, encoding and qualified analysis."),
				t("اختيار التقنية المتقدمة يتبع الإجراء، الكود المطبق، التأهيل، والقدرة على التحقق.", "Advanced technique selection follows procedure, applicable code, qualification and verification capability.")
			],
			referenceTrace: [
				RT_READING("nde-ut-immersion", "مرجع قراءة داعم للفحص بالغمر.", "Supporting reading for immersion testing."),
				RT_READING("nde-ut-emat", "مرجع قراءة داعم لـ EMAT.", "Supporting reading for EMAT."),
				RT_READING("nde-ut-presentation", "مرجع قراءة داعم لعرض البيانات المتقدمة.", "Supporting reading for advanced data presentation."),
				NORM_PENDING("ASME Section V / ISO 13588 / ISO 19285 (verify editions and scope)", "مراجع محتملة حسب التقنية؛ يجب التحقق من الإصدار والنطاق والتطبيق قبل الاستشهاد.", "Potential references depending on technique; verify edition, scope and applicability before citation.")
			],
			governance: UT_GOV,
			curriculum: {
				disciplineId: "ndt_advanced",
				levelId: "level1",
				moduleId: "mod_adv_ut"
			},
			textbook: {
				bookId: "book-paut-tofd",
				pageNumber: 1
			}
		}
	],
	standards: [
		"ASME Sec V Art. 4",
		"ASME Sec VIII Div. 1",
		"AWS D1.1",
		"ISO 17640"
	],
	sourceLanding: "https://www.nde-ed.org/NDETechniques/Ultrasonics/index.xhtml",
	limits: t("المقرر لا يمنح تأهيل UT ولا يحدد حدود قبول. القيم والمعايرة والزوايا والمقارنة بـDAC تخضع لإجراء معتمد ومواصفة العقد ونسخة الكود. النسخة الحالية للمراجعة التعليمية وتحتاج مراجعة فنية Level III قبل اعتمادها مرجعاً نهائياً.", "The course does not qualify a UT inspector or set acceptance limits. Values, calibration, angles and DAC comparison follow an approved procedure, contract specification and code edition. The current version is for educational review and requires Level III technical review before authoritative publication.")
};
//#endregion
//#region src/data/ndeEd/rt.ts
var GOV$1 = {
	status: "approved",
	technicalReviewerRole: "RT Level III",
	lastUpdatedAt: "2026-11-24",
	lastReviewedAt: "2026-11-24",
	changeLog: ["2026-11-24: Baseline governance metadata and prerequisiteLessonIds added by educational audit pilot. SME/Level III review required."]
};
var rtCourse = {
	id: "nde-rt",
	disciplineId: "conventional_ndt",
	code: "RT",
	level: "level1",
	accent: "#a78bfa",
	title: t("التصوير الإشعاعي الصناعي (RT)", "Industrial Radiographic Testing (RT)"),
	subtitle: t("المصادر، التوهين، الفيلم، الجودة، التفسير، والسلامة", "Sources, attenuation, film, quality, interpretation and safety"),
	description: t("مقرر RT يغطي فيزياء الفوتونات ومصادر الإشعاع والفيلم والتصوير الرقمي وحسابات التعرض ومؤشرات الجودة وتفسير صور اللحام، مع فصل واضح بين حدود الطريقة ومتطلبات السلامة. هيكل الموضوعات متتبع لـnde-ed.org.", "An RT course covering photon physics, sources, film and digital imaging, exposure calculations, image quality indicators and weld interpretation, with clear separation of method limits and safety requirements. Topic structure follows nde-ed.org."),
	prerequisites: t("إكمال phy-radiation، وأساسيات اللوغاريتمات.", "Complete phy-radiation and basic logarithms."),
	outcomes: [
		t("تفسير التوهين واختيار مصدر مناسب لسماكة.", "Explain attenuation and select a source for a thickness."),
		t("ضبط التعرض وكثافة الفيلم وقراءة منحنى الخصائص.", "Control exposure and film density and read a characteristic curve."),
		t("استخدام IQI وتقييم جودة الصورة.", "Use IQIs and assess image quality."),
		t("تمييز عيوب اللحام من آرتيفاكت الصورة.", "Distinguish weld flaws from image artefacts."),
		t("تطبيق مبادئ الوقت والمسافة والتدريع.", "Apply time, distance and shielding principles.")
	],
	lessons: [
		{
			id: "rt-physics",
			title: t("مصادر الإشعاع والتفاعل والتوهين", "Radiation sources, interaction and attenuation"),
			summary: t("لماذا تخترق أشعة إكس الفولاذ ولا تخترق الرصاص بنفس السهولة؟", "Why X-rays cross steel more easily than lead."),
			minutes: 22,
			objectives: [
				t("مقارنة أنبوب الأشعة والنظير المشع.", "Compare an X-ray tube with a radioisotope."),
				t("شرح التفاعلات الثلاثة الرئيسية.", "Explain the three main interactions."),
				t("تطبيق قانون التوهين وHVL.", "Apply the attenuation law and HVL.")
			],
			sections: [
				{
					heading: t("المصادر", "Sources"),
					body: t("أنبوب الأشعة السينية يولد طيفاً قابلاً للضبط بالجهد والتيار. النظائر المشعة تصدر طاقات محددة: Ir-192 وCo-60 وSe-75 أمثلة شائعة، ولكل منها نطاق سماكة مناسب. اختيار المصدر يوازن بين الاختراق والتباين وزمن التعرض. المصادر المغلقة تحتاج تصريحاً وضوابط خاصة.", "An X-ray tube produces an adjustable spectrum via voltage and current. Radioisotopes emit discrete energies: Ir-192, Co-60 and Se-75 are common, each with a suitable thickness range. Source selection balances penetration, contrast and exposure time. Sealed sources require authorisation and specific controls.")
				},
				{
					heading: t("التفاعل", "Interaction"),
					body: t("في نطاق RT الصناعي يهيمن الامتصاص الكهروضوئي عند الطاقات المنخفضة، واستطارة كومبتون عند المتوسطة والعالية، وقد يحدث إنتاج أزواج فوق 1.022 MeV. الامتصاص يزيد مع العدد الذري والكثافة؛ لذلك يظهر الفولاذ أكثف من البلاستيك بنفس السمك. الاستطارة تقلل التباين وتحتاج تدريعاً وتقييداً.", "In industrial RT, photoelectric absorption dominates at low energy, Compton scattering at medium/high energy, and pair production can occur above 1.022 MeV. Absorption rises with atomic number and density, so steel appears denser than plastic at equal thickness. Scatter reduces contrast and needs shielding and collimation.")
				},
				{
					heading: t("التوهين", "Attenuation"),
					body: t("I = I0 e^(−μx) للشعاع أحادي الطاقة، وHVL = ln2/μ. القيم الفعلية تعتمد على الطيف والسمك والهندسة؛ لذلك تُستخدم بيانات الكود والجداول المعتمدة. لا تستخدم HVL واحداً لكل الطاقات. الفوتونات المتناثرة قد تصل إلى الكاشف وتقلل التباين.", "I = I0 e^(−μx) for monoenergetic radiation, and HVL = ln2/μ. Real values depend on spectrum, thickness and geometry, so code data and approved tables are used. Do not apply one HVL to every energy. Scattered photons can reach the detector and reduce contrast.")
				}
			],
			workedExample: {
				prompt: t("HVL = 6 mm، ما نسبة الشدة بعد 18 mm؟", "HVL = 6 mm; what intensity fraction remains after 18 mm?"),
				solution: t("18/6 = 3 طبقات نصف، فتبقى (1/2)^3 = 1/8. هذا تقدير لشعاع أحادي الطاقة؛ الطيف الواقعي يعقّد الحساب.", "18/6 = 3 half-value layers, leaving (1/2)^3 = 1/8. This assumes monoenergetic radiation; a real spectrum complicates the calculation.")
			},
			exercise: {
				prompt: t("بنفس HVL، ما النسبة بعد 24 mm؟", "With the same HVL, what fraction remains after 24 mm?"),
				hint: t("24/6 = 4.", "24/6 = 4."),
				answer: t("(1/2)^4 = 1/16 من الشدة الأصلية.", "(1/2)^4 = 1/16 of the original intensity.")
			},
			quiz: quiz("rt-physics-q1", "لماذا يزيد الامتصاص الكهروضوئي في المواد ذات العدد الذري الأعلى؟", "Why is photoelectric absorption stronger in higher-atomic-number materials?", [
				["لأنها أخف", "Because they are lighter"],
				["لأن احتمال التفاعل يرتفع مع Z والكثافة", "Because interaction probability rises with Z and density"],
				["لأنها لا تنتج استطارة", "Because they produce no scatter"],
				["لأن طاقتها أقل دائماً", "Because their energy is always lower"]
			], 1, "الامتصاص الكهروضوئي يعتمد بقوة على العدد الذري والكثافة، ما يزيد التباين في المعادن الثقيلة.", "Photoelectric absorption depends strongly on atomic number and density, increasing contrast in heavy metals."),
			quizBank: [quiz("rt-physics-q2", "ما الذي يحدد مقدار امتصاص الإشعاع في المادة؟", "What affects radiation absorption in material?", [
				["سماكة المادة وكثافتها وطاقة الإشعاع", "Material thickness, density and radiation energy"],
				["لون الفيلم فقط", "Film color only"],
				["اسم المفتش", "Inspector name"],
				["اتجاه الرياح", "Wind direction"]
			], 0, "الامتصاص يعتمد على خصائص المادة والطاقة.", "Absorption depends on material properties and energy.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("rt-physics-q3", "لماذا يجب موازنة الطاقة مع السماكة؟", "Why must energy be balanced with thickness?", [
				["طاقة منخفضة جداً قد لا تخترق؛ عالية جداً قد تقلل التباين", "Too low may not penetrate; too high may reduce contrast"],
				["الطاقة لا تؤثر", "Energy has no effect"],
				["لزيادة الضوضاء دائماً", "Always to increase noise"],
				["لتقليل زمن التعريض دائماً", "Always to reduce exposure time"]
			], 0, "اختيار الطاقة يؤثر على جودة الصورة.", "Energy selection affects image quality.", {
				category: "understanding",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-xray",
				"nde-rt-interaction",
				"nde-rt-penetration",
				"nde-rt-sources"
			],
			prerequisiteLessonIds: ["phy-radiation"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-xray",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — X-Rays.", "Supporting reading: Physics — X-Rays.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-interaction",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Interaction of Radiation and Matter.", "Supporting reading: Radiography — Interaction of Radiation and Matter.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-penetration",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Depth of Penetration.", "Supporting reading: Radiography — Depth of Penetration.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-sources",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Radiation Sources.", "Supporting reading: Radiography — Radiation Sources.")
				}
			],
			governance: GOV$1,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_rt"
			},
			textbook: {
				bookId: "book-rt",
				pageNumber: 1
			},
			labId: "rt_illuminator"
		},
		{
			id: "rt-imaging",
			title: t("الفيلم والكثافة والتباين والتصوير الرقمي", "Film, density, contrast and digital imaging"),
			summary: t("كيف تتحول الفوتونات إلى صورة قابلة للتفسير؟", "How photons become an interpretable image."),
			minutes: 22,
			objectives: [
				t("شرح بنية الفيلم وتكوين الصورة.", "Explain film structure and image formation."),
				t("قراءة منحنى الخصائص وكثافة الفيلم.", "Read a characteristic curve and film density."),
				t("مقارنة CR/DR بالفيلم.", "Compare CR/DR with film.")
			],
			sections: [
				{
					heading: t("الفيلم", "Film"),
					body: t("يتكون الفيلم من قاعدة وطبقة مستحلب تحتوي حبيبات هاليد الفضة. الفوتونات أو الضوء المنبعث من الشاشة المكثفة يحوّل بعض الحبيبات إلى صورة كامنة، تتحول إلى فضة معدنية عند التحميض. المناطق الأكثر تعرضاً تصبح أغمق؛ لذلك يُعكس تفسير «الداكن» عند قراءة العيب.", "Film has a base and an emulsion with silver halide grains. Photons or light from an intensifying screen form a latent image, converted to metallic silver during development. More exposed areas become darker; this reverses the intuitive reading of a dark indication.")
				},
				{
					heading: t("الكثافة والتباين", "Density and contrast"),
					body: t("الكثافة البصرية D = log10(I0/I). التباين هو فرق الكثافة بين منطقتين. منحنى الخصائص يربط التعرض بالكثافة ويظهر منطقة الخطية والتشبع. زيادة التعرض قد ترفع الكثافة لكنها لا تزيد التباين دائماً؛ التباين يعتمد أيضاً على طاقة الإشعاع والسمك والاستطارة.", "Optical density D = log10(I0/I). Contrast is the density difference between two areas. The characteristic curve links exposure to density and shows the linear and saturation regions. More exposure may raise density but not always contrast; contrast also depends on radiation energy, thickness and scatter.")
				},
				{
					heading: t("CR وDR", "CR and DR"),
					body: t("التصوير المحوسب يستخدم صفيحة فوسفورية تُقرأ بالليزر، والرقمي المباشر يستخدم كاشفاً إلكترونياً. كلاهما يسمح بمعالجة وعرض أسرع ونطاق ديناميكي أوسع، لكنه يحتاج معايرة وجودة صورة وتوثيقاً. المعالجة الرقمية قد تخفي عيباً أو تخلق آرتيفاكت؛ لا تعدل الصورة بما يغير الدلالة.", "Computed radiography uses a photostimulable plate read by laser; direct digital radiography uses an electronic detector. Both allow faster processing and display with wider dynamic range, but need calibration, image-quality checks and records. Digital processing can hide a flaw or create artefacts; do not alter an image in a way that changes the indication.")
				}
			],
			workedExample: {
				prompt: t("كثافة 2.0 و2.6 في منطقتين. ما فرق الكثافة؟", "Densities of 2.0 and 2.6 in two areas. What is the density difference?"),
				solution: t("ΔD = 0.6. الكثافة ليست خطية مع التعرض في كل النطاق؛ يجب البقاء في منطقة منحنى الخصائص المناسبة للقراءة.", "ΔD = 0.6. Density is not linear with exposure across the whole range; stay in the suitable region of the characteristic curve.")
			},
			exercise: {
				prompt: t("إذا زادت الكثافة من 2.2 إلى 2.8، ما الفرق؟", "If density rises from 2.2 to 2.8, what is the difference?"),
				hint: t("اطرح القيمتين.", "Subtract the two values."),
				answer: t("ΔD = 0.6.", "ΔD = 0.6.")
			},
			quiz: quiz("rt-imaging-q1", "ماذا يعني منحنى خصائص الفيلم؟", "What does a film characteristic curve describe?", [
				["علاقة التعرض بالكثافة البصرية", "The relationship between exposure and optical density"],
				["علاقة السمك بالسرعة", "Thickness versus velocity"],
				["علاقة الجهد بالتيار", "Voltage versus current"],
				["علاقة التردد بالطول الموجي", "Frequency versus wavelength"]
			], 0, "المنحنى يعرض استجابة الفيلم للتعرض ويساعد في اختيار الكثافة والتباين.", "The curve shows film response to exposure and guides density and contrast selection."),
			quizBank: [quiz("rt-imaging-q2", "ما دور IQI في التصوير الإشعاعي؟", "What is the role of an IQI in radiography?", [
				["مؤشر لجودة الصورة/الحساسية المحققة", "An indicator of achieved image quality/sensitivity"],
				["مصدر إشعاعي إضافي", "An additional radiation source"],
				["جهاز قياس سمك فقط", "Only a thickness gauge"],
				["بديل عن الفيلم", "A replacement for film"]
			], 0, "IQI يساعد على إثبات جودة الصورة المحققة.", "IQI helps demonstrate achieved image quality.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("rt-imaging-q3", "هل رؤية IQI تعني اكتشاف كل العيوب؟", "Does seeing the IQI mean all flaws are detected?", [
				["لا، IQI مؤشر جودة وليس ضماناً لاكتشاف كل العيوب", "No, IQI is a quality indicator, not a guarantee of detecting all flaws"],
				["نعم دائماً", "Yes always"],
				["يعني فقط أن السمك صحيح", "It only means thickness is correct"],
				["يلغي الحاجة للتفسير", "It removes need for interpretation"]
			], 0, "جودة الصورة ضرورية لكنها ليست كافية وحدها.", "Image quality is necessary but not sufficient alone.", {
				category: "critical_thinking",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-rt-film",
				"nde-rt-density",
				"nde-rt-curves",
				"nde-rt-contrast"
			],
			prerequisiteLessonIds: ["rt-physics"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-rt-film",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Radiographic Film.", "Supporting reading: Radiography — Radiographic Film.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-density",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Radiographic Density.", "Supporting reading: Radiography — Radiographic Density.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-curves",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Film Characteristic Curves.", "Supporting reading: Radiography — Film Characteristic Curves.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-contrast",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Radiographic Contrast.", "Supporting reading: Radiography — Radiographic Contrast.")
				}
			],
			governance: GOV$1,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-rt",
				pageNumber: 2
			}
		},
		{
			id: "rt-technique",
			title: t("التعرض وهندسة التصوير وجودة الصورة", "Exposure, geometry and image quality"),
			summary: t("كيف تختار المسافة والزمن والـIQI؟", "How to choose distance, time and the IQI."),
			minutes: 24,
			objectives: [
				t("تطبيق قانون التربيع العكسي على زمن التعرض.", "Apply the inverse-square law to exposure time."),
				t("شرح تأثير الحجم البؤري والمسافة على الحدّة.", "Explain focal spot and distance effects on sharpness."),
				t("اختيار IQI وتقييم الجودة.", "Select an IQI and assess quality.")
			],
			sections: [
				{
					heading: t("الهندسة", "Geometry"),
					body: t("المسافة بين المصدر والقطعة والكاشف تحدد التكبير والحدّة. الحجم البؤري الصغير يحسن الحدّة، لكنه يقلل الشدة المتاحة. يجب أن يكون المصدر والقطعة والكاشف في ترتيب مناسب، وأن يقلل التكبير والانحراف قدر الإمكان. التشوه الهندسي قد يوحي بعيب غير موجود.", "Source-to-object and object-to-detector distances set magnification and sharpness. A small focal spot improves sharpness but reduces available intensity. Source, object and detector must be arranged appropriately, minimising magnification and distortion. Geometric distortion can mimic a flaw.")
				},
				{
					heading: t("التعرض والمسافة", "Exposure and distance"),
					body: t("الشدة تتناسب مع 1/r²، لذا للحفاظ على التعرض عند مضاعفة المسافة يلزم زمن أكبر أربع مرات. التعرض الفعلي يعتمد أيضاً على التيار والجهد والفيلم والتدريع. استخدم مخطط التعرض المعتمد أو حسابات الإجراء، وتحقق بالكثافة المقاسة.", "Intensity follows 1/r², so doubling distance requires four times the time to maintain exposure. Actual exposure also depends on current, voltage, film and filtration. Use the approved exposure chart or procedure calculation and verify with measured density.")
				},
				{
					heading: t("مؤشرات جودة الصورة", "Image quality indicators"),
					body: t("تُستخدم أسلاك أو ألواح IQI لقياس حساسية التقنية. موضع المؤشر واتجاهه مهمان، ويجب أن يظهر السلك المطلوب أو الثقب المطلوب وفق المعيار. قلة التعرض أو الاستطارة أو سوء الهندسة تظهر كفقدان في الجودة. لا تعتمد على «صورة جميلة» بدلاً من مؤشر قابل للقياس.", "Wire or plaque IQIs measure technique sensitivity. Their position and orientation matter, and the required wire or hole must be visible per the standard. Under-exposure, scatter or poor geometry show as lost quality. Do not substitute a “nice image” for a measurable indicator.")
				}
			],
			workedExample: {
				prompt: t("المسافة من 700 mm إلى 1000 mm. كم يزيد زمن التعرض تقريباً؟", "Distance changes from 700 mm to 1000 mm. How much must exposure time increase?"),
				solution: t("(1000/700)² ≈ 2.04، أي نحو ضعف الزمن للحفاظ على نفس التعرض. تحقق بالكثافة المقاسة ولا تفترض تساوي الشدة.", "(1000/700)² ≈ 2.04, about double the time to maintain exposure. Verify with measured density; do not assume equal intensity.")
			},
			exercise: {
				prompt: t("إذا تضاعفت المسافة، كيف يتغير الزمن؟", "If distance doubles, how does time change?"),
				hint: t("1/r².", "1/r²."),
				answer: t("يزيد أربع مرات للحفاظ على نفس الشدة عند الكاشف.", "It becomes four times longer to keep the same detector intensity.")
			},
			quiz: quiz("rt-technique-q1", "ما الهدف من IQI؟", "What is the purpose of an IQI?", [
				["قياس سمك المادة", "Measure material thickness"],
				["التحقق من حساسية جودة الصورة", "Verify image-quality sensitivity"],
				["تحديد نوع النظير", "Identify the isotope"],
				["قياس الجرعة", "Measure dose"]
			], 1, "IQI مؤشر قابل للقياس على جودة التقنية وحساسية الصورة، وليس مقياس سمك.", "An IQI is a measurable indicator of technique and image sensitivity, not a thickness gauge."),
			quizBank: [quiz("rt-technique-q2", "ما تأثير عدم الوضوح الهندسي؟", "What is the effect of geometric unsharpness?", [
				["تقليل وضوح حواف الدلالات والتفاصيل", "Reducing sharpness of indication edges and details"],
				["زيادة التباين دائماً", "Always increasing contrast"],
				["تحسين جودة الصورة", "Improving image quality"],
				["لا تأثير", "No effect"]
			], 0, "الهندسة تؤثر على وضوح الصورة.", "Geometry affects image sharpness.", {
				category: "understanding",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("rt-technique-q3", "ما عامل يمكن ضبطه لتقليل عدم الوضوح الهندسي؟", "Which factor can be adjusted to reduce geometric unsharpness?", [
				["تقليل حجم المصدر/زيادة SFD أو تحسين الهندسة حسب القيود", "Reduce source size/increase SFD or improve geometry within constraints"],
				["زيادة الاهتزاز", "Increase vibration"],
				["تقليل المسافة بين الفيلم والقطعة بشكل عشوائي", "Randomly reduce film-object distance"],
				["إزالة IQI", "Remove IQI"]
			], 0, "الهندسة الجيدة تقلل Ug.", "Good geometry reduces Ug.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-rt-exposure",
				"nde-rt-quality",
				"nde-rt-curves",
				"nde-rt-sources"
			],
			prerequisiteLessonIds: ["rt-imaging"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-rt-exposure",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Exposure Calculations.", "Supporting reading: Radiography — Exposure Calculations.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-quality",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Controlling Radiographic Quality.", "Supporting reading: Radiography — Controlling Radiographic Quality.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-curves",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Film Characteristic Curves.", "Supporting reading: Radiography — Film Characteristic Curves.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-sources",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Radiation Sources.", "Supporting reading: Radiography — Radiation Sources.")
				}
			],
			governance: GOV$1,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-rt",
				pageNumber: 3
			},
			labId: "rt_illuminator"
		},
		{
			id: "rt-interpretation",
			title: t("تفسير صور اللحام والآرتيفاكت", "Weld radiograph interpretation and artefacts"),
			summary: t("كيف تميز المسامية من الخبث من الشرخ؟", "How to tell porosity from slag from a crack."),
			minutes: 24,
			objectives: [
				t("ربط شكل الدلالة بنوع العيب المحتمل.", "Relate indication shape to likely flaw type."),
				t("تمييز آرتيفاكت الفيلم والمعالجة.", "Recognise film and processing artefacts."),
				t("تسجيل الموقع والمقاس والمرجع.", "Record location, size and reference.")
			],
			sections: [
				{
					heading: t("العيوب الشائعة", "Common flaws"),
					body: t("المسامية تظهر كدوائر داكنة متفرقة أو تجمعات. الخبث يظهر كخط داكن غير منتظم متقطع. عدم الانصهار يظهر كخط داكن حاد بطول الوصلة. الشروخ قد تكون خطوطاً دقيقة متعرجة، وقد تحتاج زاوية أو طريقة أخرى لتأكيدها. التنغستن يظهر كبقع فاتحة شديدة الامتصاص.", "Porosity appears as scattered dark rounded spots or clusters. Slag appears as irregular, interrupted dark lines. Lack of fusion appears as a sharp dark line along the joint. Cracks may be fine irregular lines and may need another angle or method to confirm. Tungsten appears as bright, highly absorbing spots.")
				},
				{
					heading: t("الآرتيفاكت", "Artefacts"),
					body: t("قد تنتج الخطوط من خدوش الفيلم أو المعالجة أو الشاشة أو الاستطارة. البقع قد تكون من غبار أو قطرات. الحواف الداكنة قد تكون أثراً هندسياً. لا تفسر صورة واحدة دون التحقق من الإعداد والفيلم والمعالجة والمقارنة مع صور مرجعية.", "Lines may come from film scratches, processing, screens or scatter. Spots may be dust or drips. Dark edges may be geometric effects. Do not interpret a single image without checking setup, film, processing and comparison with reference images.")
				},
				{
					heading: t("التسجيل", "Recording"),
					body: t("سجل رقم الصورة والقطعة والموقع والاتجاه والمصدر والمسافة والزمن والكثافة وIQI والتاريخ والمفسر. استخدم رسماً أو صورة مرجعية لتحديد الموقع بدقة. القبول والرفض يعودان إلى معيار الكود والخدمة، وليس إلى مظهر الصورة وحده.", "Record image number, part, location, direction, source, distance, time, density, IQI, date and interpreter. Use a drawing or reference image to locate the indication precisely. Acceptance and rejection follow the code criterion and service, not appearance alone.")
				}
			],
			workedExample: {
				prompt: t("خط داكن حاد بطول الوصلة في صورة لحام تناكبي. ما الاحتمال؟", "A sharp dark line along a butt weld in a radiograph. What is likely?"),
				solution: t("قد يكون عدم انصهار أو شرخاً. تحقق من الاتجاه والامتداد والزوايا الأخرى، واستخدم UT أو MT/PT للتأكيد حسب المادة والموقع. لا تعلن الرفض من الصورة وحدها؛ اربطها بالمعيار والفحص المكمل.", "It may be lack of fusion or a crack. Check orientation, extent and other angles, and use UT or MT/PT for confirmation as appropriate. Do not reject from the image alone; link it to the criterion and complementary examination.")
			},
			exercise: {
				prompt: t("كيف يظهر الخبث عادة في الصورة؟", "How does slag typically appear?"),
				hint: t("خط داكن غير منتظم، وليس دوائر منتظمة.", "Irregular dark line, not regular circles."),
				answer: t("خط داكن غير منتظم/متقطع، بخلاف المسامية الدائرية والشق الحاد.", "An irregular/interrupted dark line, unlike rounded porosity or a sharp crack.")
			},
			quiz: quiz("rt-interpretation-q1", "أي دلالة تظهر كدوائر داكنة متفرقة؟", "Which indication appears as scattered dark rounded spots?", [
				["الخبث", "Slag"],
				["المسامية", "Porosity"],
				["عدم الانصهار", "Lack of fusion"],
				["التنغستن", "Tungsten"]
			], 1, "الغاز المحبوس ينتج تجاويف كروية تظهر كدوائر داكنة في الصورة.", "Trapped gas forms rounded cavities that appear as dark circles."),
			quizBank: [quiz("rt-interpretation-q2", "لماذا يجب تمييز آثار الفيلم/المعالجة من عيوب اللحام؟", "Why distinguish film/processing artifacts from weld flaws?", [
				["لأن بعض العلامات قد تكون ناتجة عن معالجة أو خدش وليست عيباً", "Because some marks may be processing/scratch artifacts, not flaws"],
				["لأن كل علامة هي شرخ", "Because every mark is a crack"],
				["لأن الفيلم لا يظهر عيوباً", "Because film shows no flaws"],
				["لتجنب حفظ الصورة", "To avoid saving image"]
			], 0, "التفسير الخاطئ قد يسبب رفضاً أو قبولاً خاطئاً.", "Misinterpretation can cause false reject or accept.", {
				category: "understanding",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("rt-interpretation-q3", "عند الاشتباه في دلالة، ما أفضل إجراء؟", "When an indication is suspected, what is the best action?", [
				["التحقق من الموقع/الكثافة/المصدر المحتمل وتوثيقها وطلب مراجعة مؤهلة عند الحاجة", "Verify location/density/possible source, document it, and seek qualified review when needed"],
				["تجاهلها فوراً", "Ignore immediately"],
				["افتراض أنها مقبولة دائماً", "Assume always acceptable"],
				["حذف الصورة", "Delete image"]
			], 0, "الشك يتطلب تحققاً وتوثيقاً، لا تخميناً.", "Uncertainty requires verification and documentation, not guessing.", {
				category: "critical_thinking",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-rt-interp",
				"nde-rt-quality",
				"nde-rt-contrast"
			],
			prerequisiteLessonIds: ["rt-technique"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-rt-interp",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Interpretation of Welds.", "Supporting reading: Radiography — Interpretation of Welds.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-quality",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Controlling Radiographic Quality.", "Supporting reading: Radiography — Controlling Radiographic Quality.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-contrast",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Radiographic Contrast.", "Supporting reading: Radiography — Radiographic Contrast.")
				}
			],
			governance: GOV$1,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-rt",
				pageNumber: 4
			}
		},
		{
			id: "rt-safety",
			title: t("السلامة الإشعاعية وإدارة الموقع", "Radiation safety and site control"),
			summary: t("الوقت والمسافة والتدريع ليست شعارات.", "Time, distance and shielding are not slogans."),
			minutes: 20,
			objectives: [
				t("تطبيق مبادئ ALARA والوقت والمسافة والتدريع.", "Apply ALARA, time, distance and shielding."),
				t("شرح وظيفة أجهزة المسح والجرعات.", "Explain survey meters and dosimeters."),
				t("تحديد عناصر السيطرة على الموقع.", "Identify site-control elements.")
			],
			sections: [
				{
					heading: t("المبادئ", "Principles"),
					body: t("قلل زمن التعرض، زد المسافة، واستخدم التدريع المناسب. الشدة تتناسب مع 1/r²، والتدريع يقلل الشدة حسب المادة والطاقة. تُحدد حدود المنطقة المحظورة بواسطة شخص مؤهل وأجهزة معايرة، لا بالتقدير. لا تفترض أن جداراً عادياً يحقق التدريع المطلوب.", "Reduce exposure time, increase distance and use suitable shielding. Intensity follows 1/r², and shielding attenuates according to material and energy. Controlled-area boundaries are set by a qualified person using calibrated instruments, not estimation. Do not assume an ordinary wall provides the required shielding.")
				},
				{
					heading: t("القياس والمراقبة", "Measurement and monitoring"),
					body: t("مقاييس المعدل (survey meters) تقيس شدة الإشعاع في الموقع، ومقاييس الجرعة الشخصية تسجل التعرض الفردي. يجب التحقق من معايرة الأجهزة واستجابة الطاقة، واستخدام مقياس مناسب للنطاق. السجلات والتصاريح والمراقبة جزء من العمل، لا إجراء شكلي.", "Survey meters measure site dose rate; personal dosimeters record individual exposure. Verify calibration and energy response and use an instrument suited to the range. Records, permits and monitoring are part of the job, not paperwork.")
				},
				{
					heading: t("السيطرة على الموقع", "Site control"),
					body: t("تشمل الحواجز واللافتات والتحكم في الدخول والاتصال والتنسيق مع الآخرين. المصدر المفتوح يحتاج إجراءات خاصة، والمصدر المغلق يحتاج التأكد من إعادته إلى الحاوية بعد العمل. لا تترك مصدراً دون تأمين أو تبدأ عملاً دون تصريح.", "Controls include barriers, signs, access control, communication and coordination with others. Open sources need special procedures; sealed sources must be confirmed back in their shielded container after work. Never leave a source unsecured or start without authorisation.")
				}
			],
			workedExample: {
				prompt: t("معدل الجرعة 40 µSv/h على متر. ما القيمة على مترين (مع تجاهل التدريع)؟", "A dose rate of 40 µSv/h at one metre. What is it at two metres, ignoring shielding?"),
				solution: t("1/r² يقلل المعدل إلى الربع: 10 µSv/h. على 4 أمتار يصبح 2.5 µSv/h. القياس الفعلي قد يختلف بسبب الاستطارة والتدريع.", "1/r² reduces it to one quarter: 10 µSv/h. At 4 m it becomes 2.5 µSv/h. Actual readings may differ due to scatter and shielding.")
			},
			exercise: {
				prompt: t("إذا كان المعدل 80 µSv/h على متر، فما المتوقع على 4 أمتار؟", "If the rate is 80 µSv/h at one metre, what is expected at 4 m?"),
				hint: t("المسافة تضاعفت مرتين، أي 1/16.", "Distance increased twice, so 1/16."),
				answer: t("80/16 = 5 µSv/h تقريباً.", "80/16 = 5 µSv/h approximately.")
			},
			quiz: quiz("rt-safety-q1", "ما الأنسب عند الحاجة لتقليل الجرعة في موقع تصوير؟", "What is most appropriate to reduce dose at a radiographic site?", [
				["زيادة زمن التعرض", "Increase exposure time"],
				["الاعتماد على المسافة والتدريع وتقليل الزمن", "Use distance, shielding and reduced time"],
				["إزالة الحواجز لتسهيل الحركة", "Remove barriers for movement"],
				["إيقاف أجهزة المسح", "Switch off survey meters"]
			], 1, "الوقت والمسافة والتدريع هي ضوابط الجرعة الأساسية، مع القياس والمراقبة.", "Time, distance and shielding are the core dose controls, supported by measurement and monitoring."),
			quizBank: [quiz("rt-safety-q2", "ما المبادئ الثلاثة الأساسية للحماية الإشعاعية؟", "What are the three basic radiation protection principles?", [
				["الزمن، المسافة، الحماية", "Time, distance, shielding"],
				["السرعة، الحرارة، الضغط", "Speed, heat, pressure"],
				["التردد، السعة، الطور", "Frequency, amplitude, phase"],
				["اللون، الكثافة، التباين", "Color, density, contrast"]
			], 0, "هذه مبادئ أساسية لتقليل الجرعة.", "These are basic principles to reduce dose.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("rt-safety-q3", "قبل التعريض الإشعاعي، ما الإجراء المهم؟", "Before radiographic exposure, what is important?", [
				["تأمين المنطقة، التحكم في الوصول، والتحقق من إجراءات السلامة المعتمدة", "Secure area, control access, and verify approved safety procedures"],
				["بدء التعريض فوراً لتوفير الوقت", "Start exposure immediately to save time"],
				["السماح لأي شخص بالاقتراب", "Allow anyone nearby"],
				["إلغاء حدود الجرعة", "Ignore dose limits"]
			], 0, "السلامة الإشعاعية شرط مسبق لا يمكن تجاوزه.", "Radiation safety is a non-negotiable prerequisite.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-rt-safety",
				"nde-xray",
				"nde-rt-penetration"
			],
			prerequisiteLessonIds: ["rt-physics"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-rt-safety",
					verified: true,
					note: t("مرجع قراءة داعم: NDE Engineering — Radiation Detectors.", "Supporting reading: NDE Engineering — Radiation Detectors.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-xray",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — X-Rays.", "Supporting reading: Physics — X-Rays.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-penetration",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Depth of Penetration.", "Supporting reading: Radiography — Depth of Penetration.")
				}
			],
			governance: GOV$1,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-rt",
				pageNumber: 5
			},
			labId: "rt_illuminator"
		}
	],
	standards: [
		"ASME Sec V Art. 2",
		"ASTM E94 / E1742",
		"ISO 17636"
	],
	sourceLanding: "https://www.nde-ed.org/NDETechniques/Radiography/index.xhtml",
	limits: t("المقرر لا يؤهل مشغّل تصوير إشعاعي ولا يحدد حدود جرعة أو تدريع ملزمة. العمل الميداني يتطلب ترخيصاً وتدريباً وإشرافاً وفق اللوائح المحلية.", "The course does not qualify a radiographer or set binding dose or shielding limits. Field work requires licensing, training and supervision under local regulations.")
};
//#endregion
//#region src/data/ndeEd/et.ts
var GOV = {
	status: "approved",
	technicalReviewerRole: "ET Level III",
	lastUpdatedAt: "2026-11-24",
	lastReviewedAt: "2026-11-24",
	changeLog: ["2026-11-24: Baseline governance metadata and prerequisiteLessonIds added by educational audit pilot. SME/Level III review required."]
};
//#endregion
//#region src/data/ndeEd/index.ts
var NDE_ED_COURSES = [
	physicsCourse,
	vtCourse,
	ptCourse,
	mtCourse,
	utCourse,
	rtCourse,
	{
		id: "nde-et",
		disciplineId: "ndt_advanced",
		code: "ET",
		level: "level1",
		accent: "#a78bfa",
		title: t("التيارات الدوامية المتقدمة (ET)", "Advanced Eddy Current Testing (ET)"),
		subtitle: t("الحث الكهرومغناطيسي، المستوى الممانعي، المسابر، والقياس دون تلامس", "Electromagnetic induction, the impedance plane, probes and non-contact measurement"),
		description: t("مقرر في الفحص بالتيارات الدوامية للأسطح الموصلة: كيف يتولد التيار الدوامي، وكيف يغيّر العيب ممانعة الملف، وكيف تُقرأ الإشارة على المستوى الممانعي. تستخدم صفحات nde-ed.org لهيكلة الموضوعات، والصياغة والأمثلة والأسئلة أصلية لإنسكو.", "A course on eddy current testing of conductive surfaces: how eddy currents are induced, how a flaw changes coil impedance, and how the impedance-plane signal is read. Topic structure follows the nde-ed.org pages; wording, examples and questions are original INSCO work."),
		prerequisites: t("أساسيات الكهرباء والمغناطيسية (قانون فاراداي، النفاذية، الموصلية) ووحدات القياس.", "Electrical and magnetic fundamentals (Faraday’s law, permeability, conductivity) and measurement units."),
		outcomes: [
			t("شرح توليد التيار الدوامي وعمق الاختراق وحسابه.", "Explain eddy current induction, depth of penetration and its calculation."),
			t("اختيار المسافة والتردد والمسبار المناسب لكل تطبيق.", "Select frequency, lift-off and probe type for each application."),
			t("قراءة الإشارة على المستوى الممانعي وربط الطور بالعمق.", "Read the impedance-plane signal and relate phase to depth."),
			t("كشف شرخ سطحي وقياس موصلية وقياس سماكة طلاء غير موصل.", "Detect a surface crack, measure conductivity and measure non-conductive coating thickness."),
			t("بيان حدود ET: المواد الموصلة فقط، والعمق المحدود، وتأثير النفاذية.", "State ET limits: conductive materials only, limited depth, permeability effects.")
		],
		lessons: [
			{
				id: "et-principles",
				title: t("مبدأ الحث وعمق الاختراق", "Induction and depth of penetration"),
				summary: t("لماذا يتكون التيار الدوامي، وإلى أي عمق يصل؟", "Why eddy currents form and how deep they reach."),
				minutes: 24,
				objectives: [
					t("شرح قانون فاراداي وتوليد التيار الدوامي في موصل.", "Explain Faraday’s law and eddy current generation in a conductor."),
					t("حساب عمق الاختراق القياسي من التردد والموصلية والنفاذية.", "Calculate standard depth of penetration from frequency, conductivity and permeability."),
					t("تفسير لماذا لا يصلح ET للمواد غير الموصلة.", "Explain why ET does not apply to non-conductive materials.")
				],
				sections: [
					{
						heading: t("من الملف إلى المعدن", "From coil to metal"),
						body: t("يمر تيار متردد في ملف فينشأ مجال مغناطيسي متغير. عند تقريب الملف من موصل، يحث هذا المجال تيارات دوامية مغلقة داخل المعدن وفق قانون فاراداي. تنتج هذه التيارات مجالاً معاكساً يغيّر ممانعة الملف الظاهرة (المقاومة والمفاعلة). أي تغيير في الموصلية أو النفاذية أو الهندسة أو وجود عيب يعدّل المسار، فيتغير ما يقيسه الجهاز.", "An alternating current in a coil creates a changing magnetic field. Brought near a conductor, that field induces closed eddy currents by Faraday’s law. The currents produce an opposing field that changes the coil’s apparent impedance (resistance and reactance). Any change in conductivity, permeability, geometry or a discontinuity alters the path, and therefore what the instrument measures.")
					},
					{
						heading: t("عمق الاختراق", "Depth of penetration"),
						body: t("تقل كثافة التيار الدوامي مع العمق. عمق الاختراق القياسي δ هو العمق الذي تهبط عنده الكثافة إلى نحو 37% من قيمتها السطحية، ويُقدر بـ δ = 1/√(π f μ σ)، حيث f التردد وσ الموصلية وμ النفاذية. زيارة التردد أو الموصلية أو النفاذية تقلل δ. في المواد الحديدية تسيطر النفاذية العالية فيصبح الاختراق ضحلاً جداً مقارنة بالألومنيوم أو النحاس.", "Eddy current density decays with depth. The standard depth of penetration δ is where density falls to about 37% of its surface value, approximately δ = 1/√(π f μ σ), with f frequency, σ conductivity and μ permeability. Increasing frequency, conductivity or permeability reduces δ. In ferromagnetic steel, high permeability dominates and penetration becomes very shallow compared with aluminium or copper.")
					},
					{
						heading: t("حدود المبدأ", "Principle limits"),
						body: t("لا يمكن توليد تيار دوامي في عازل، لذلك لا يستخدم ET على البلاستيك أو الزجاج أو الخرسانة. وحتى في المعادن، الاختراق الفعلي محدود عادة ببضعة ملليمترات، كما أن التغيّر في النفاذية أو الهندسة أو المسافة ينتج إشارة تشبه إشارة العيب. لذلك يجب فصل هذه المتغيرات بمعايرة مرجعية وثابتة.", "No eddy current can be induced in an insulator, so ET is not used on plastics, glass or concrete. Even in metals, practical penetration is usually limited to a few millimetres, and changes in permeability, geometry or lift-off produce signals resembling a flaw. These variables must be separated with a stable reference calibration.")
					}
				],
				workedExample: {
					prompt: t("قارن عمق الاختراق في ألومنيوم عند 100 kHz وعند 400 kHz.", "Compare penetration depth in aluminium at 100 kHz and at 400 kHz."),
					solution: t("من δ = 1/√(π f μ σ) نجد أن δ يتناسب عكسياً مع الجذر التربيعي للتردد. رفع التردد أربع مرات يخفض δ إلى النصف. التردد المنخفض يفحص أعمق لكنه أقل حساسية للعيوب الصغيرة السطحية.", "From δ = 1/√(π f μ σ), δ is inversely proportional to the square root of frequency. Raising frequency four times halves δ. Lower frequency inspects deeper but is less sensitive to small surface flaws.")
				},
				exercise: {
					prompt: t("لماذا لا يمكن فحص أنبوب PVC بتيارات دوامية؟", "Why can a PVC pipe not be inspected with eddy currents?"),
					hint: t("فكر في شرط وجود وسط موصل.", "Think about the requirement for a conductive medium."),
					answer: t("لأن PVC عازل، ولا يمكن حث تيارات دوامية فيه. ET يحتاج مادة موصلة كهربائياً.", "PVC is an insulator and cannot carry induced eddy currents. ET requires an electrically conductive material.")
				},
				quiz: quiz("et-principles-q1", "ما الذي يحدث لعمق الاختراق عند رفع تردد الفحص؟", "What happens to depth of penetration when test frequency is increased?", [
					["يزداد خطياً", "It increases linearly"],
					["ينخفض", "It decreases"],
					["لا يتأثر", "It is unaffected"],
					["ينعدم تماماً", "It becomes zero"]
				], 1, "δ يتناسب عكسياً مع الجذر التربيعي للتردد، لذا رفع التردد يقلل العمق.", "δ is inversely proportional to the square root of frequency, so a higher frequency reduces depth."),
				quizBank: [quiz("et-principles-q2", "ما الذي يولد التيارات الدوامية في قطعة موصلة؟", "What generates eddy currents in a conductive part?", [
					["مجال مغناطيسي متغير", "A changing magnetic field"],
					["ضوء مرئي", "Visible light"],
					["وسط اقتران مائي فقط", "Only water couplant"],
					["ضغط ميكانيكي ثابت", "Constant mechanical pressure"]
				], 0, "ET يعتمد على الحث الكهرومغناطيسي.", "ET relies on electromagnetic induction.", {
					category: "knowledge",
					difficulty: "easy",
					reviewStatus: "approved"
				}), quiz("et-principles-q3", "لماذا يقتصر ET تقليدياً على المواد الموصلة؟", "Why is conventional ET limited to conductive materials?", [
					["لأنه يحتاج تيارات مستحثة في المادة", "Because it needs induced currents in the material"],
					["لأنه يحتاج مغنطة دائمة", "Because it needs permanent magnetization"],
					["لأنه يستخدم نافذاً سائلاً", "Because it uses liquid penetrant"],
					["لأنه يعتمد على فيلم إشعاعي", "Because it depends on radiographic film"]
				], 0, "الموصلية شرط لتكوين eddy currents.", "Conductivity is required for eddy current generation.", {
					category: "understanding",
					difficulty: "easy",
					reviewStatus: "approved"
				})],
				sources: [
					"nde-et-principles",
					"nde-magnetism",
					"nde-et-formulas"
				],
				prerequisiteLessonIds: ["phy-waves"],
				assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
				referenceTrace: [
					{
						kind: "reading_support",
						sourceId: "nde-et-principles",
						verified: true,
						note: t("مرجع قراءة داعم: Eddy Current Testing — Basic Principles.", "Supporting reading: Eddy Current Testing — Basic Principles.")
					},
					{
						kind: "reading_support",
						sourceId: "nde-magnetism",
						verified: true,
						note: t("مرجع قراءة داعم: Physics — Magnetism.", "Supporting reading: Physics — Magnetism.")
					},
					{
						kind: "reading_support",
						sourceId: "nde-et-formulas",
						verified: true,
						note: t("مرجع قراءة داعم: Eddy Current — Inspection Formulas.", "Supporting reading: Eddy Current — Inspection Formulas.")
					}
				],
				governance: GOV,
				curriculum: {
					disciplineId: "ndt_advanced",
					levelId: "level1",
					moduleId: "mod_adv_et"
				}
			},
			{
				id: "et-probes",
				title: t("المسابر والتلامس ورفع الملف", "Probes, coupling and lift-off"),
				summary: t("مسابر مطلقة وتفاضلية، وملفات داخل الأنابيب، وأثر رفع الملف.", "Absolute and differential probes, tube coils and the lift-off effect."),
				minutes: 24,
				objectives: [
					t("التمييز بين المسبار المطلق والتفاضلي واختيار المناسب.", "Distinguish absolute and differential probes and select appropriately."),
					t("شرح أثر رفع الملف ومعامل الامتلاء على الحساسية.", "Explain lift-off and fill factor effects on sensitivity."),
					t("ضبط المسافة والزاوية والتغطية في فحص سطح.", "Set distance, angle and coverage for a surface scan.")
				],
				sections: [
					{
						heading: t("أنماط التشغيل", "Modes of operation"),
						body: t("المسبار المطلق يقيس الممانعة المطلقة للمنطقة تحت الملف، وهو حساس للتغيرات التدريجية مثل الموصلية والسماكة، لكنه ينزاح مع الحرارة والاستقرار. المسبار التفاضلي يقارن ملفين متجاورين، فيلغي التغيرات البطيئة المشتركة ويبرز العيوب الموضعية الحادة، لكنه قد يخفي عيباً طويلاً منتظماً تحت الملفين معاً.", "An absolute probe measures the absolute impedance under the coil. It is sensitive to gradual changes such as conductivity and thickness but drifts with temperature and instrument stability. A differential probe compares two adjacent coils, cancelling common slow drift and emphasising sharp local flaws, but it can hide a long uniform defect spanning both coils.")
					},
					{
						heading: t("الملفات الداخلية والخارجية", "Inside and outside coils"),
						body: t("فحص الأنابيب يستخدم غالباً ملفاً داخلياً (bobbin) يمر داخل الأنبوب. كلما اقترب قطر الملف من القطر الداخلي ارتفع معامل الامتلاء وتحسنت الحساسية. الملفات الخارجية (pancake) تناسب المسح اليدوي على الأسطح واللحامات. يجب أن تكون المسافة ثابتة أثناء المسح، وإلا تغيرت الإشارة بسبب رفع الملف لا بسبب العيب.", "Tube inspection commonly uses an internal bobbin coil pulled through the tube. The closer the coil diameter to the bore, the higher the fill factor and the better the sensitivity. Surface (pancake) coils suit manual scanning of plates and welds. The gap must stay constant during the scan, otherwise the signal changes from lift-off rather than from a flaw.")
					},
					{
						heading: t("رفع الملف والتدريع", "Lift-off and shielding"),
						body: t("زيادة المسافة بين الملف والسطح تخفض الاقتران وتغيّر الممانعة. هذا يفسد الكشف إذا تغيرت المسافة، لكنه يُستغل لقياس سماكة طلاء غير موصل. التدريع يقلل المجال الخارجي ويحسّن التركيز. يجب معايرة المسبار على سطح مرجعي من نفس المادة وبمسافة مماثلة لمسافة الفحص.", "Increasing the coil-to-surface gap reduces coupling and changes impedance. This spoils detection when the gap varies, but it is exploited to measure non-conductive coating thickness. Shielding reduces stray field and improves focus. Calibrate the probe on a reference of the same material and at a stand-off similar to the inspection.")
					}
				],
				workedExample: {
					prompt: t("مسبار مطلق يُظهر انزياحاً تدريجياً أثناء مسح طويل. كيف تفرّق بينه وبين عيب؟", "An absolute probe drifts steadily across a long scan. How do you separate drift from a flaw?"),
					solution: t("أعد المسح في الاتجاه المعاكس وبسرعة مختلفة. الانزياح التدريجي المرتبط بالزمن أو الحرارة يتكرر ولا يرتبط بموقع، بينما العيب يظهر في الموضع نفسه. يمكن أيضاً استخدام مسبار تفاضلي أو ضبط التوازن قبل كل مقطع.", "Rescan in the opposite direction and at a different speed. Time- or temperature-related drift recurs without a fixed location, whereas a flaw appears at the same position. A differential probe or rebalancing before each section also helps.")
				},
				exercise: {
					prompt: t("ما فائدة معامل الامتلاء العالي في فحص أنبوب بملف داخلي؟", "What is the benefit of a high fill factor in internal tube inspection?"),
					hint: t("فكر في قوة الاقتران بين الملف والجدار.", "Think about coupling between coil and wall."),
					answer: t("يرفع الاقتران ويحسّن نسبة الإشارة إلى الضوضاء، فيزيد احتمال كشف العيوب الصغيرة.", "It improves coupling and signal-to-noise, increasing the chance of detecting small flaws.")
				},
				quiz: quiz("et-probes-q1", "أي ميزة يقدمها المسبار التفاضلي؟", "Which advantage does a differential probe offer?", [
					["كشف العيوب الطويلة المنتظمة بسهولة أكبر", "Easier detection of long uniform defects"],
					["تقليل الانزياح المشترك والتغيرات التدريجية", "Reducing common drift and gradual changes"],
					["قياس السماكة المطلقة مباشرة", "Direct absolute thickness measurement"],
					["العمل على المواد العازلة", "Working on insulating materials"]
				], 1, "مقارنة ملفين متجاورين تلغي التغيرات المشتركة البطيئة.", "Comparing two adjacent coils cancels common slow changes."),
				quizBank: [quiz("et-probes-q2", "ما الفرق العام بين المسبار المطلق والتفاضلي؟", "What is a general difference between absolute and differential probes?", [
					["المطلق يقيس استجابة ملف واحد؛ التفاضلي يقارن بين ملفين/منطقتين", "Absolute measures one coil response; differential compares two coils/areas"],
					["لا فرق", "No difference"],
					["التفاضلي للإشعاع فقط", "Differential is for radiation only"],
					["المطلق لا يستخدم في ET", "Absolute is not used in ET"]
				], 0, "تصميم المسبار يؤثر على الاستجابة والضوضاء.", "Probe design affects response and noise.", {
					category: "knowledge",
					difficulty: "medium",
					reviewStatus: "approved"
				}), quiz("et-probes-q3", "متى يكون lift-off مشكلة في ET؟", "When is lift-off a problem in ET?", [
					["عندما تغير مسافة المسبار يغير الإشارة ويخفي أو يحاكي عيباً", "When probe distance changes signal and masks or mimics a flaw"],
					["عندما يكون السطح نظيفاً", "When surface is clean"],
					["عندما تكون المادة موصلة", "When material is conductive"],
					["لا يكون مشكلة أبداً", "Never a problem"]
				], 0, "lift-off متغير مهم يجب فصله.", "Lift-off is an important variable to separate.", {
					category: "application",
					difficulty: "medium",
					reviewStatus: "approved"
				})],
				sources: ["nde-et-probes", "nde-et-principles"],
				prerequisiteLessonIds: ["et-principles"],
				assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
				referenceTrace: [{
					kind: "reading_support",
					sourceId: "nde-et-probes",
					verified: true,
					note: t("مرجع قراءة داعم: Eddy Current — Probe Mode of Operation.", "Supporting reading: Eddy Current — Probe Mode of Operation.")
				}, {
					kind: "reading_support",
					sourceId: "nde-et-principles",
					verified: true,
					note: t("مرجع قراءة داعم: Eddy Current Testing — Basic Principles.", "Supporting reading: Eddy Current Testing — Basic Principles.")
				}],
				governance: GOV,
				curriculum: {
					disciplineId: "ndt_advanced",
					levelId: "level1",
					moduleId: "mod_adv_et"
				},
				labId: "ut_lab"
			},
			{
				id: "et-impedance",
				title: t("المستوى الممانعي والطور والترشيح", "The impedance plane, phase and filtering"),
				summary: t("كيف تُقرأ الإشارة: الاتجاه يعني العمق والمسافة تعني الحجم.", "How to read the signal: direction for depth, magnitude for size."),
				minutes: 26,
				objectives: [
					t("قراءة إشارة على مستوي المقاومة والمفاعلة.", "Read a signal on the resistance–reactance plane."),
					t("ربط زاوية الطور بعمق العيب وتأثير رفع الملف.", "Relate phase angle to flaw depth and lift-off."),
					t("ضبط المرشحات ومراجع المعايرة دون إخفاء العيب.", "Set filters and reference standards without masking a flaw.")
				],
				sections: [
					{
						heading: t("لماذا المستوي الممانعي؟", "Why the impedance plane?"),
						body: t("يعرض الجهاز الممانعة كمتجه: المحور الأفقي للمقاومة والرأسي للمفاعلة. تُعاير نقطة الصفر على سطح سليم، ثم يرسم تغير الإشارة عند العيب. الطول والعرض يعطيان فكرة عن الحجم، والاتجاه (الطور) يعطي فكرة عن العمق ونوع التغير. عرض المستوي الممانعي أهم من مجرد سهم على شاشة رقمية.", "The instrument displays impedance as a vector: resistance on the horizontal axis, reactance on the vertical. The null is set on sound material, then the signal change is traced. Magnitude and width suggest size, while direction (phase) suggests depth and the type of change. The impedance-plane display carries more information than a single numeric arrow.")
					},
					{
						heading: t("الطور وعمق الاختراق", "Phase and depth"),
						body: t("يتأخر طور التيار الدوامي مع العمق بنحو 45 درجة لكل عمق اختراق قياسي. لذلك تظهر العيوب الأعمق بزوايا طور مختلفة عن العيوب السطحية، ويستخدم ذلك لتقدير العمق النسبي بعد معايرة على عيوب مرجعية معروفة. لا تعتمد زاوية الطور وحدها لتحديد العمق بدقة مطلقة؛ فهي تقدير يعتمد على المادة والهندسة والتردد.", "Eddy current phase lags with depth by roughly 45° per standard depth of penetration. Deeper flaws therefore appear at different phase angles from surface flaws, which is used to estimate relative depth after calibration on known reference flaws. Do not treat phase alone as an absolute depth measurement; it is an estimate that depends on material, geometry and frequency.")
					},
					{
						heading: t("المراجع والترشيح", "References and filtering"),
						body: t("المعايرة تكون على عيب مرجعي أو كتلة مرجعية مطابقة للمادة والهندسة. المرشحات تخفض الضوضاء والدوران والاهتزاز، لكن الترشيح الزائد يخفض السعة ويُزيح الطور وقد يخفي عيباً صغيراً. اضبط أقل ترشيح يحقق استقراراً مقبولاً، ووثّق إعداداته. أعد المعايرة عند تغيير المسبار أو السطح أو التردد.", "Calibrate on a reference flaw or block matched to the material and geometry. Filters suppress noise, wobble and vibration, but excessive filtering reduces amplitude, shifts phase and may hide a small flaw. Use the least filtering that gives acceptable stability, and record the settings. Recalibrate after changing probe, surface or frequency.")
					}
				],
				workedExample: {
					prompt: t("عيبان: أحدهما سطحي والآخر على عمق قريب من δ. أيهما يظهر بطور أكبر ولماذا؟", "Two flaws: one surface-breaking and one near a depth of δ. Which shows the larger phase angle and why?"),
					solution: t("العيب الأعمق يظهر عند طور متأخر أكبر، لأن الطور يتأخر مع العمق بنحو 45° لكل δ. يجب مقارنة الزوايا على نفس المعايرة والتردد والمادة.", "The deeper flaw appears at a larger lagging phase angle because phase lags with depth by about 45° per δ. Compare angles only under the same calibration, frequency and material.")
				},
				exercise: {
					prompt: t("اذكر خطرين للترشيح المفرط.", "Name two risks of excessive filtering."),
					hint: t("فكر في السعة والطور والعيوب الصغيرة.", "Think amplitude, phase and small flaws."),
					answer: t("خفض سعة الإشارة وتغيير الطور، مما يقلل احتمال كشف العيوب الصغيرة أو يجعل تقدير العمق خاطئاً.", "It reduces signal amplitude and shifts phase, lowering the chance of detecting small flaws or biasing depth estimates.")
				},
				quiz: quiz("et-impedance-q1", "ماذا يمثل اتجاه متجه الإشارة على المستوي الممانعي بعد المعايرة؟", "After calibration, what does the direction of the signal vector on the impedance plane represent?", [
					["لون السطح", "Surface colour"],
					["الطور، المرتبط بالعمق ونوع التغيّر", "Phase, related to depth and type of change"],
					["سماكة الطلاء فقط", "Coating thickness only"],
					["سرعة المسح حصراً", "Scan speed exclusively"]
				], 1, "الطور يقدم تقديراً للعمق ونوع التغيّر بعد معايرة مناسبة.", "Phase gives an estimate of depth and type of change after suitable calibration."),
				quizBank: [quiz("et-impedance-q2", "ما فائدة impedance plane في ET؟", "What is the value of the impedance plane in ET?", [
					["يساعد على تمييز استجابات مختلفة مثل العيب، lift-off، والتوصيلية", "It helps distinguish responses such as flaw, lift-off and conductivity"],
					["يقيس درجة الحرارة فقط", "It only measures temperature"],
					["يستبدل المعايرة", "It replaces calibration"],
					["يعرض صورة إشعاعية", "It displays a radiographic image"]
				], 0, "عرض الطور/السعة يساعد في التفسير.", "Phase/amplitude display aids interpretation.", {
					category: "understanding",
					difficulty: "medium",
					reviewStatus: "approved"
				}), quiz("et-impedance-q3", "لماذا المعايرة على عينة مرجعية ضرورية؟", "Why is calibration on a reference standard necessary?", [
					["لضبط الاستجابة وفهم اتجاه/طور إشارات العيوب والمتغيرات", "To set response and understand phase/direction of flaw and variable signals"],
					["لزيادة الضوضاء", "To increase noise"],
					["لإلغاء الحاجة للمشغل", "To remove operator need"],
					["لجعل كل الإشارات متساوية", "To make all signals identical"]
				], 0, "بدون مرجع تصبح الإشارة صعبة التفسير.", "Without reference, signal interpretation is unreliable.", {
					category: "application",
					difficulty: "easy",
					reviewStatus: "approved"
				})],
				sources: [
					"nde-et-impedance",
					"nde-et-procedures",
					"nde-et-formulas"
				],
				prerequisiteLessonIds: ["et-probes"],
				assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
				referenceTrace: [
					{
						kind: "reading_support",
						sourceId: "nde-et-impedance",
						verified: true,
						note: t("مرجع قراءة داعم: Eddy Current — Complex Impedance Plane.", "Supporting reading: Eddy Current — Complex Impedance Plane.")
					},
					{
						kind: "reading_support",
						sourceId: "nde-et-procedures",
						verified: true,
						note: t("مرجع قراءة داعم: Eddy Current — Phase Lag and Reference Standards.", "Supporting reading: Eddy Current — Phase Lag and Reference Standards.")
					},
					{
						kind: "reading_support",
						sourceId: "nde-et-formulas",
						verified: true,
						note: t("مرجع قراءة داعم: Eddy Current — Inspection Formulas.", "Supporting reading: Eddy Current — Inspection Formulas.")
					}
				],
				governance: GOV,
				curriculum: {
					disciplineId: "ndt_advanced",
					levelId: "level1",
					moduleId: "mod_adv_et"
				}
			},
			{
				id: "et-applications",
				title: t("التطبيقات: الشروخ والأنابيب والقياس", "Applications: cracks, tubes and measurement"),
				summary: t("أين يعمل ET فعلاً، وأين تخدعه الهندسة؟", "Where ET works, and where geometry misleads it."),
				minutes: 24,
				objectives: [
					t("اختيار المسبار والتردد لكشف شرخ سطحي.", "Choose probe and frequency for surface crack detection."),
					t("شرح فحص الأنابيب بملف داخلي وحدوده.", "Explain bobbin tube inspection and its limits."),
					t("قياس الموصلية والتحقق من المعالجة الحرارية.", "Measure conductivity and verify heat treatment.")
				],
				sections: [
					{
						heading: t("الشروخ السطحية", "Surface-breaking cracks"),
						body: t("الشق السطحي يقطع مسار التيار الدوامي فيزيد المقاومة ويُنتج إشارة حادة. كلما كان الشق أعمق أو أطول كانت الإشارة أكبر، لكن اتجاه الشق بالنسبة لاتجاه التيار مهم: شق موازٍ للتيار ينتج إشارة أضعف بكثير من شق عمودي عليه. لهذا يُمسح باتجاهين متعامدين على الأقل.", "A surface crack interrupts the eddy current path, raising resistance and producing a sharp signal. Deeper or longer cracks give larger signals, but orientation relative to current matters: a crack parallel to the current produces a much weaker signal than one perpendicular to it. Scan in at least two perpendicular directions.")
					},
					{
						heading: t("الأنابيب", "Tubes"),
						body: t("ملف bobbin داخلي يتجاوب مع تآكل الجدار والشروخ الطولية والدائرية بدرجات متفاوتة، ويعطي صورة على شكل شريط. الألواح الداعمة والحواجز والانحناءات تنتج إشارات هندسية يجب تمييزها. الترددات المتعددة أو الطور يمكن أن يساعدا في فصل دعم الأنبوب عن العيب، لكن ذلك يحتاج معايرة وكتلاً مرجعية.", "An internal bobbin coil responds differently to wall loss and to longitudinal or circumferential cracks, producing a strip-chart trace. Support plates, baffles and bends create geometric signals that must be distinguished. Multiple frequencies or phase analysis can help separate a support from a flaw, but this requires calibration and reference blocks.")
					},
					{
						heading: t("القياس دون تلامس", "Non-contact measurement"),
						body: t("يمكن قياس الموصلية الكهربائية كمؤشر على السبيكة أو المعالجة الحرارية، وقياس سماكة طلاء غير موصل عبر رفع الملف، وقياس سماكة رقائق موصلة. القيم تتأثر بالحرارة والسطح والهندسة، لذا يُعاير الجهاز على عينات معروفة ويُصحح لدرجة الحرارة. لا تُستخدم قراءة واحدة كدليل قبول دون حد مرجعي.", "Conductivity can be measured as an indicator of alloy or heat treatment, non-conductive coating thickness via lift-off, and thin conductive sheet thickness. Values are affected by temperature, surface and geometry, so calibrate on known samples and correct for temperature. A single reading is not acceptance evidence without a reference limit.")
					}
				],
				workedExample: {
					prompt: t("فحص أنبوب: إشارة متكررة عند كل لوح داعم. كيف تتعامل؟", "Tube inspection shows a signal repeating at every support plate. How do you proceed?"),
					solution: t("الموقع المتكرر والدوري يوحي بإشارة هندسية من الدعم. استخدم تردداً أو طوراً مختلفاً أو مسباراً آخر، وقارن بإشارة لوح داعم مرجعي. لا تُسجل عيباً قبل استبعاد المصدر الهندسي.", "A repeating, periodic location suggests a geometric support signal. Use another frequency, phase or probe and compare against a reference support. Do not record a flaw before excluding the geometric source.")
				},
				exercise: {
					prompt: t("لماذا يُمسح السطح باتجاهين متعامدين؟", "Why scan a surface in two perpendicular directions?"),
					hint: t("فكر في اتجاه الشق بالنسبة للتيار.", "Think about crack orientation relative to current."),
					answer: t("لأن الشق الموازي للتيار يعطي إشارة ضعيفة؛ المسح المتعامد يضمن قطع مسار التيار في أحد الاتجاهين.", "A crack parallel to the current gives a weak signal; crossing directions ensures the current path is interrupted in one of them.")
				},
				quiz: quiz("et-applications-q1", "أي إشارة قد تكون هندسية لا عيباً في فحص أنبوب بملف داخلي؟", "Which signal may be geometric rather than a flaw in bobbin tube inspection?", [
					["إشارة عند كل لوح داعم بموضع متكرر", "A signal at every support plate in a repeating position"],
					["إشارة حادة عشوائية في جدار سليم", "A sharp random signal in an undamaged wall"],
					["إشارة تتغير مع زيادة العمق", "A signal that changes with increasing depth"],
					["إشارة عند تغيير المعايرة", "A signal when calibration changes"]
				], 0, "التكرار الدوري عند الدعامات مؤشر هندسي شائع يجب استبعاده قبل تسجيل عيب.", "Periodic repetition at supports is a common geometric indication that must be excluded before recording a flaw."),
				quizBank: [quiz("et-applications-q2", "أي تطبيق شائع لـ ET؟", "Which is a common ET application?", [
					["كشف شروخ سطحية وفحص الأنابيب/المبادلات الحرارية", "Surface crack detection and tube/heat exchanger inspection"],
					["تصوير فيلم لحام سميك فقط", "Only thick weld film radiography"],
					["قياس المغنطة المتبقية فقط", "Only residual magnetism measurement"],
					["فحص PT للعيوب تحت السطح", "PT for subsurface flaws"]
				], 0, "ET قوي في تطبيقات موصلة محددة.", "ET is strong in specific conductive applications.", {
					category: "knowledge",
					difficulty: "easy",
					reviewStatus: "approved"
				}), quiz("et-applications-q3", "ما قيد مهم عند فحص المواد الحديدية المغناطيسية بـ ET؟", "What is an important limitation when inspecting ferromagnetic materials with ET?", [
					["تغير النفاذية المغناطيسية قد يؤثر على الإشارة ويحتاج تقنية/إعداد مناسب", "Magnetic permeability variation can affect signal and needs suitable technique/setup"],
					["لا يوجد أي قيد", "No limitation"],
					["تصبح المادة شفافة", "Material becomes transparent"],
					["يزداد عمق الاختراق بلا حدود", "Penetration depth becomes unlimited"]
				], 0, "النفاذية عامل مؤثر يجب التحكم فيه.", "Permeability is an influencing factor to control.", {
					category: "understanding",
					difficulty: "medium",
					reviewStatus: "approved"
				})],
				sources: [
					"nde-et-applications",
					"nde-et-standards",
					"nde-et-procedures"
				],
				prerequisiteLessonIds: ["et-impedance"],
				assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
				referenceTrace: [
					{
						kind: "reading_support",
						sourceId: "nde-et-applications",
						verified: true,
						note: t("مرجع قراءة داعم: Eddy Current — Surface Cracks and Tube Inspection.", "Supporting reading: Eddy Current — Surface Cracks and Tube Inspection.")
					},
					{
						kind: "reading_support",
						sourceId: "nde-et-standards",
						verified: true,
						note: t("مرجع قراءة داعم: Eddy Current — Standards and Methods.", "Supporting reading: Eddy Current — Standards and Methods.")
					},
					{
						kind: "reading_support",
						sourceId: "nde-et-procedures",
						verified: true,
						note: t("مرجع قراءة داعم: Eddy Current — Phase Lag and Reference Standards.", "Supporting reading: Eddy Current — Phase Lag and Reference Standards.")
					}
				],
				governance: GOV,
				curriculum: {
					disciplineId: "ndt_advanced",
					levelId: "level1",
					moduleId: "mod_adv_et"
				},
				textbook: {
					bookId: "book-et",
					pageNumber: 1
				}
			},
			{
				id: "et-advanced",
				title: t("تقنيات متقدمة وحدود صريحة", "Advanced techniques and explicit limits"),
				summary: t("ترددات متعددة ونبضية وحقل بعيد، ومتى لا يُستخدم ET.", "Multi-frequency, pulsed and remote-field, and when ET is not suitable."),
				minutes: 26,
				objectives: [
					t("شرح دور الترددات المتعددة في فصل الإشارات المتداخلة.", "Explain multi-frequency mixing to separate overlapping signals."),
					t("وصف التيار النبضي والحقل البعيد وحالات استخدامهما.", "Describe pulsed eddy current and remote-field sensing and their uses."),
					t("كتابة بيان حدود لفحص ET قبل التنفيذ.", "Write a limits statement for an ET inspection before execution.")
				],
				sections: [
					{
						heading: t("الترددات المتعددة", "Multiple frequencies"),
						body: t("قياس واحد عند تردد واحد يخلط بين العيب والدعم والرفع والهندسة. القياس عند ترددات مختلفة يعطي إشارات تتفاعل مع هذه المتغيرات بطرق مختلفة، ثم تُدمج (mix) لإلغاء أحدها وإبراز الآخر. اختيار الترددات والدمج يحتاج دراسة ونماذج مرجعية؛ الخلط الخاطئ قد يلغي العيب نفسه.", "A single frequency mixes flaw, support, lift-off and geometry. Different frequencies interact with these variables differently; they can be mixed to suppress one and highlight another. Selecting frequencies and mixing requires study and reference samples, since an incorrect mix can cancel the flaw itself.")
					},
					{
						heading: t("النبضي والحقل البعيد", "Pulsed and remote field"),
						body: t("التيار النبضي يستخدم نبضة عريضة النطاق تخترق أعمق وتسمح بقياس سماكة الجدار تحت العزل أو الطلاء، وهو مفيد في خطوط الأنابيب المعزولة. الحقل البعيد يستخدم ملف إثارة وملف التقاط متباعدين بمسافة، ويناسب الأنابيب الحديدية السميكة والمناطق التي يتعذر فيها الوصول إلى السطح الداخلي. كلاهما أبطأ وأقل دقة من الفحص السطحي الموضعي.", "Pulsed eddy current uses a broadband pulse that penetrates deeper and allows wall-thickness measurement under insulation or coating, useful on insulated piping. Remote-field sensing uses separated exciter and detector coils at a distance and suits thick ferromagnetic tubes and areas with no internal access. Both are slower and less precise than local surface ET.")
					},
					{
						heading: t("حدود يجب كتابتها", "Limits that must be written"),
						body: t("قبل الفحص اكتب: المواد الموصلة فقط، والحد الأقصى للعمق المتوقع، وتأثير النفاذية في الفولاذ، وحساسية الاتجاه (الشروخ الموازية للتيار)، وأثر الرفع والهندسة والدعم، وحدود دقة تقدير العمق، والحاجة إلى معايرة مرجعية. هذه ليست تفاصيل إدارية؛ إنها شرط لصلاحية النتيجة.", "Before inspection, state: conductive materials only, expected maximum depth, permeability effects in steel, orientation sensitivity (cracks parallel to current), lift-off and geometric effects including supports, accuracy limits of depth estimation, and the need for reference calibration. These are not administrative details; they are conditions for a valid result.")
					}
				],
				workedExample: {
					prompt: t("خط أنابيب معزول تريد قياس تآكل الجدار دون إزالة العزل. ما التقنية الأنسب؟", "An insulated pipeline needs wall-loss measurement without removing insulation. Which technique fits?"),
					solution: t("التيار النبضي (pulsed eddy current) هو المرشح الشائع، لأنه يخترق العزل والطلاء ويكوّن تقديراً للتآكل. يجب معايرة على عينات بسماكات معروفة وتوثيق حدود الدقة والمناطق التي لا يصلها الفحص.", "Pulsed eddy current is the usual candidate because it penetrates insulation and coating to estimate wall loss. Calibrate on known thickness samples and document accuracy limits and inaccessible areas.")
				},
				exercise: {
					prompt: t("اذكر ثلاثة حدود يجب ذكرها في تقرير ET.", "Name three limits that must appear in an ET report."),
					hint: t("فكر في المادة والعمق والاتجاه والهندسة.", "Think material, depth, orientation and geometry."),
					answer: t("أي ثلاثة من: المواد الموصلة فقط، العمق المحدود، تأثير النفاذية، حساسية الاتجاه، أثر رفع الملف، الإشارات الهندسية، دقة تقدير العمق.", "Any three of: conductive materials only, limited depth, permeability effects, orientation sensitivity, lift-off, geometric signals, depth-estimation accuracy.")
				},
				quiz: quiz("et-advanced-q1", "ما الفكرة الأساسية في دمج الترددات (frequency mixing)؟", "What is the core idea of frequency mixing?", [
					["زيادة عدد المسابر فقط", "Only increasing the number of probes"],
					["إلغاء إشارة غير مرغوبة مثل الدعم أو الرفع وإبراز العيب", "Suppressing an unwanted signal such as a support or lift-off while highlighting the flaw"],
					["تحويل ET إلى طريقة صوتية", "Converting ET into an acoustic method"],
					["الاستغناء عن المعايرة", "Eliminating calibration"]
				], 1, "الدمج يجمع إشارات ترددات مختلفة لإلغاء متغير هندسي أو رفع وإبقاء إشارة العيب.", "Mixing combines signals from different frequencies to cancel a geometric or lift-off variable while retaining the flaw signal."),
				quizBank: [quiz("et-advanced-q2", "ما فائدة تعدد الترددات في ET؟", "What is a benefit of multi-frequency ET?", [
					["المساعدة على فصل متغيرات مثل الدعم/الرفع عن إشارة العيب", "Helping separate variables like support/lift-off from flaw signal"],
					["إلغاء الحاجة للمعايرة", "Eliminating calibration"],
					["جعل ET يعمل على البلاستيك", "Making ET work on plastic"],
					["زيادة سماكة المادة", "Increasing material thickness"]
				], 0, "الترددات المتعددة أداة لفصل التأثيرات.", "Multi-frequency is a tool for separating effects.", {
					category: "understanding",
					difficulty: "medium",
					reviewStatus: "approved"
				}), quiz("et-advanced-q3", "قبل استخدام تقنية ET متقدمة، ما القرار الصحيح؟", "Before using an advanced ET technique, what is the correct decision?", [
					["التأكد من ملاءمتها للهدف والقيود والمعايرة والإجراء المعتمد", "Confirm suitability for objective, limitations, calibration and approved procedure"],
					["استخدامها لأنها متقدمة فقط", "Use it only because it is advanced"],
					["إلغاء تقرير الحدود", "Skip limits reporting"],
					["استبدال كل طرق NDT الأخرى دائماً", "Always replace all other NDT methods"]
				], 0, "اختيار التقنية يعتمد على الملاءمة والقيود.", "Technique selection depends on suitability and limitations.", {
					category: "critical_thinking",
					difficulty: "medium",
					reviewStatus: "approved"
				})],
				sources: [
					"nde-et-advanced",
					"nde-et-standards",
					"nde-et-formulas"
				],
				prerequisiteLessonIds: ["et-applications"],
				assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
				referenceTrace: [
					{
						kind: "reading_support",
						sourceId: "nde-et-advanced",
						verified: true,
						note: t("مرجع قراءة داعم: Eddy Current — Multiple Frequency Techniques.", "Supporting reading: Eddy Current — Multiple Frequency Techniques.")
					},
					{
						kind: "reading_support",
						sourceId: "nde-et-standards",
						verified: true,
						note: t("مرجع قراءة داعم: Eddy Current — Standards and Methods.", "Supporting reading: Eddy Current — Standards and Methods.")
					},
					{
						kind: "reading_support",
						sourceId: "nde-et-formulas",
						verified: true,
						note: t("مرجع قراءة داعم: Eddy Current — Inspection Formulas.", "Supporting reading: Eddy Current — Inspection Formulas.")
					}
				],
				governance: GOV,
				curriculum: {
					disciplineId: "ndt_advanced",
					levelId: "level1",
					moduleId: "mod_adv_et"
				}
			}
		],
		standards: [
			"ASME Sec V Art. 8",
			"ISO 15548",
			"ASTM E426",
			"ASTM E309"
		],
		sourceLanding: "https://www.nde-ed.org/NDETechniques/EddyCurrent/index.xhtml",
		limits: t("هذا المقرر تعليمي ولا يؤهل فاحص ET ولا يعتمد إجراءً أو حداً لتآكل الجدار. القيم والأمثلة لا تُستخدم كقرار قبول. يتطلب الفحص إجراءً معتمداً ومعايرة مرجعية ومواصفة عقد ونسخة كود مرخصة.", "This course is educational and does not qualify an ET inspector or approve a procedure or wall-loss limit. Values and examples are not acceptance decisions. Inspection requires an approved procedure, reference calibration, a contract specification and a licensed code edition.")
	}
];
var NDE_ED_LESSONS = NDE_ED_COURSES.flatMap((course) => course.lessons);
var NDE_ED_TOTAL_MINUTES = NDE_ED_LESSONS.reduce((sum, lesson) => sum + lesson.minutes, 0);
var NDE_ED_EDITORIAL_DATE = "2026-10-21";
var NDE_ED_ATTRIBUTION = {
	publisher: "Iowa State University — Center for Nondestructive Evaluation",
	site: "https://www.nde-ed.org/",
	statement: {
		ar: "استُخدمت صفحات nde-ed.org لتحديد هيكل الموضوعات والقراءة الداعمة. الصياغة والأمثلة وأسئلة الفحص أصلية لإنسكو ولم تُنسخ من الموقع. لا يعني ذلك اعتماداً أو شراكة من جامعة ولاية آيوا.",
		en: "nde-ed.org pages were used to structure topics and provide supporting reading. Wording, examples and assessment questions are original INSCO work, not copied from the site. This does not imply endorsement or partnership by Iowa State University."
	}
};
function getSource(sourceId) {
	return NDE_ED_SOURCE_MAP[sourceId];
}
function courseMinutes(course) {
	return course.lessons.reduce((sum, lesson) => sum + lesson.minutes, 0);
}
/** All questions for a lesson: primary quiz + optional quizBank. */
function lessonQuestions(lesson) {
	return [lesson.quiz, ...lesson.quizBank || []];
}
/** Quiz items used by the course-level self-check; one per lesson, in order. */
function courseAssessment(course) {
	return course.lessons.map((lesson) => ({
		lessonId: lesson.id,
		lessonTitle: lesson.title,
		quiz: lesson.quiz,
		questionBank: lessonQuestions(lesson)
	}));
}
//#endregion
//#region src/ai/corpus.ts
/**
* The searchable corpus: every textbook page and every course lesson, built in
* memory from the same data the reader and the EDB/EPUB builders use.
*
* Keeping one builder means a page added to a textbook is searchable and
* citable immediately — there is no second index to forget to update.
*
* Runs in the browser and in Node (no imports beyond the data modules).
*/
function join(parts) {
	return parts.filter((part) => Boolean(part && part.trim())).join("\n");
}
function textbookDocuments() {
	const documents = [];
	for (const book of NDT_TEXTBOOKS) for (const page of book.pages) {
		const keyPointsAr = (page.keyPointsAr ?? []).join("\n");
		const keyPointsEn = (page.keyPointsEn ?? []).join("\n");
		const quizAr = page.quizQuestion ? join([
			page.quizQuestion.questionAr,
			page.quizQuestion.explanationAr,
			(page.quizQuestion.optionsAr ?? []).join("\n")
		]) : "";
		const quizEn = page.quizQuestion ? join([
			page.quizQuestion.questionEn,
			page.quizQuestion.explanationEn,
			(page.quizQuestion.optionsEn ?? []).join("\n")
		]) : "";
		documents.push({
			id: `${book.id}#p${page.pageNumber}`,
			kind: "textbook",
			bookId: book.id,
			pageNumber: page.pageNumber,
			title: {
				ar: page.pageTitleAr,
				en: page.pageTitleEn
			},
			section: {
				ar: page.chapterTitleAr,
				en: page.chapterTitleEn
			},
			discipline: book.discipline,
			text: {
				ar: join([
					page.contentAr,
					keyPointsAr,
					page.formula?.descriptionAr,
					quizAr
				]),
				en: join([
					page.contentEn,
					keyPointsEn,
					page.formula?.descriptionEn,
					quizEn
				])
			}
		});
	}
	return documents;
}
function courseDocuments() {
	const documents = [];
	for (const course of NDE_ED_COURSES) {
		documents.push({
			id: `${course.id}#overview`,
			kind: "course",
			bookId: course.id,
			courseId: course.id,
			title: course.title,
			section: course.subtitle,
			discipline: course.disciplineId,
			text: {
				ar: join([
					course.description.ar,
					course.outcomes.map((outcome) => outcome.ar).join("\n"),
					course.prerequisites.ar
				]),
				en: join([
					course.description.en,
					course.outcomes.map((outcome) => outcome.en).join("\n"),
					course.prerequisites.en
				])
			}
		});
		for (const lesson of course.lessons) documents.push({
			id: `${course.id}#${lesson.id}`,
			kind: "lesson",
			bookId: course.id,
			courseId: course.id,
			lessonId: lesson.id,
			title: lesson.title,
			section: course.title,
			discipline: course.disciplineId,
			text: {
				ar: join([
					lesson.summary.ar,
					lesson.objectives.map((item) => item.ar).join("\n"),
					lesson.sections.map((section) => join([section.heading.ar, section.body.ar])).join("\n"),
					join([lesson.workedExample.prompt.ar, lesson.workedExample.solution.ar]),
					join([lesson.exercise.prompt.ar, lesson.exercise.answer.ar]),
					join([lesson.quiz.question.ar, lesson.quiz.explanation.ar])
				]),
				en: join([
					lesson.summary.en,
					lesson.objectives.map((item) => item.en).join("\n"),
					lesson.sections.map((section) => join([section.heading.en, section.body.en])).join("\n"),
					join([lesson.workedExample.prompt.en, lesson.workedExample.solution.en]),
					join([lesson.exercise.prompt.en, lesson.exercise.answer.en]),
					join([lesson.quiz.question.en, lesson.quiz.explanation.en])
				])
			}
		});
	}
	return documents;
}
var cache = null;
/** Built once per process (or per tab); the source data is static. */
function getCorpus() {
	if (!cache) cache = [...textbookDocuments(), ...courseDocuments()];
	return cache;
}
var statsCache = null;
function getCorpusStats() {
	if (statsCache) return statsCache;
	const documents = getCorpus();
	const books = /* @__PURE__ */ new Set();
	let pages = 0;
	let courses = 0;
	let lessons = 0;
	for (const document of documents) if (document.kind === "textbook") {
		pages += 1;
		books.add(document.bookId);
	} else if (document.kind === "course") courses += 1;
	else lessons += 1;
	statsCache = {
		documents: documents.length,
		pages,
		courses,
		lessons,
		books: books.size
	};
	return statsCache;
}
function targetOf(document) {
	if (document.kind === "textbook") return {
		tab: "edb",
		bookId: document.bookId,
		pageNumber: document.pageNumber
	};
	return {
		tab: "courses",
		courseId: document.courseId ?? document.bookId
	};
}
//#endregion
//#region src/ai/synonyms.ts
var TERM_GROUPS = [
	{
		id: "crack",
		ar: [
			"شق",
			"شروخ",
			"شقوق",
			"تشقق",
			"صدع",
			"صدوع"
		],
		en: [
			"crack",
			"cracks",
			"cracking",
			"cracked",
			"fissure"
		]
	},
	{
		id: "porosity",
		ar: [
			"مسامية",
			"مسام",
			"ثقب",
			"ثقوب"
		],
		en: [
			"porosity",
			"pore",
			"pores",
			"porous"
		]
	},
	{
		id: "slag",
		ar: ["خبث", "شوائب الخبث"],
		en: [
			"slag",
			"inclusion",
			"inclusions"
		]
	},
	{
		id: "lack-of-fusion",
		ar: ["عدم الانصهار", "نقص الانصهار"],
		en: [
			"lack of fusion",
			"lof",
			"incomplete fusion"
		]
	},
	{
		id: "lack-of-penetration",
		ar: [
			"نقص التغلغل",
			"نقص الاختراق",
			"عدم الاختراق"
		],
		en: [
			"lack of penetration",
			"incomplete penetration",
			"lop"
		]
	},
	{
		id: "undercut",
		ar: [
			"قطع تحت",
			"تهدل الحافة",
			"اخدود"
		],
		en: ["undercut", "undercutting"]
	},
	{
		id: "lamination",
		ar: ["تصفيح", "انفصال صفيحي"],
		en: [
			"lamination",
			"laminations",
			"lamellar"
		]
	},
	{
		id: "corrosion",
		ar: [
			"تآكل",
			"تأكل",
			"صدأ"
		],
		en: [
			"corrosion",
			"corrosive",
			"rust",
			"pitting"
		]
	},
	{
		id: "defect",
		ar: [
			"عيب",
			"عيوب",
			"خلل",
			"عدم استمرارية"
		],
		en: [
			"defect",
			"defects",
			"flaw",
			"flaws",
			"discontinuity",
			"discontinuities",
			"imperfection"
		]
	},
	{
		id: "weld",
		ar: [
			"لحام",
			"ملحومة",
			"ملحوم",
			"وصلة لحام"
		],
		en: [
			"weld",
			"welding",
			"welded",
			"weldment",
			"joint"
		]
	},
	{
		id: "base-metal",
		ar: ["معدن الأساس", "المعدن الأم"],
		en: [
			"base metal",
			"parent metal",
			"parent material"
		]
	},
	{
		id: "haz",
		ar: ["منطقة متأثرة بالحرارة", "المنطقة المتأثرة"],
		en: ["haz", "heat affected zone"]
	},
	{
		id: "preheat",
		ar: ["تسخين مسبق", "التسخين المسبق"],
		en: [
			"preheat",
			"preheating",
			"pre-heat"
		]
	},
	{
		id: "pwht",
		ar: [
			"معالجة حرارية بعد اللحام",
			"المعالجة الحرارية",
			"التخفيف الإجهادي"
		],
		en: [
			"pwht",
			"post weld heat treatment",
			"post-weld",
			"stress relief",
			"stress relieving"
		]
	},
	{
		id: "transducer",
		ar: [
			"محول طاقة",
			"مسبار",
			"رأس الفحص"
		],
		en: [
			"transducer",
			"probe",
			"search unit"
		]
	},
	{
		id: "couplant",
		ar: [
			"وسط اقتران",
			"مادة الاقتران",
			"جيل"
		],
		en: [
			"couplant",
			"coupling",
			"gel"
		]
	},
	{
		id: "frequency",
		ar: ["تردد", "ذبذبة"],
		en: [
			"frequency",
			"mhz",
			"hertz"
		]
	},
	{
		id: "wavelength",
		ar: ["طول موجي", "الطول الموجي"],
		en: ["wavelength", "lambda"]
	},
	{
		id: "attenuation",
		ar: ["تخميد", "انخفاض السعة"],
		en: [
			"attenuation",
			"attenuate",
			"attenuated"
		]
	},
	{
		id: "calibration",
		ar: [
			"معايرة",
			"معايرة الجهاز",
			"ضبط"
		],
		en: [
			"calibration",
			"calibrate",
			"calibrated",
			"standardisation",
			"standardization"
		]
	},
	{
		id: "reference-block",
		ar: [
			"كتلة مرجعية",
			"قطعة معايرة",
			"بلوك معايرة"
		],
		en: [
			"reference block",
			"calibration block",
			"iiw",
			"step wedge"
		]
	},
	{
		id: "sensitivity",
		ar: ["حساسية"],
		en: ["sensitivity", "gain"]
	},
	{
		id: "resolution",
		ar: [
			"تمييز",
			"دقة التحليل",
			"قدرة التمييز"
		],
		en: ["resolution", "resolving power"]
	},
	{
		id: "acceptance",
		ar: [
			"معايير القبول",
			"قبول",
			"مقبول"
		],
		en: [
			"acceptance criteria",
			"acceptance",
			"acceptable"
		]
	},
	{
		id: "rejection",
		ar: ["رفض", "مرفوض"],
		en: [
			"rejection",
			"rejected",
			"rejectable"
		]
	},
	{
		id: "penetrant",
		ar: [
			"سائل نافذ",
			"السوائل النافذة",
			"سائل الاختراق"
		],
		en: [
			"penetrant",
			"penetrant testing",
			"dye penetrant",
			"liquid penetrant"
		]
	},
	{
		id: "developer",
		ar: ["مطور", "المادة المطورة"],
		en: ["developer"]
	},
	{
		id: "emulsifier",
		ar: ["مستحلب", "المستحلبات"],
		en: ["emulsifier", "emulsification"]
	},
	{
		id: "dwell",
		ar: [
			"زمن التشرب",
			"زمن الانتظار",
			"وقت التشرب"
		],
		en: [
			"dwell",
			"dwell time",
			"penetration time"
		]
	},
	{
		id: "magnetization",
		ar: [
			"تمغنط",
			"التمغنط",
			"مغنطة"
		],
		en: [
			"magnetization",
			"magnetisation",
			"magnetizing",
			"magnetising",
			"magnetised"
		]
	},
	{
		id: "yoke",
		ar: [
			"مغناطيس Y",
			"مغناطيس يدوي",
			"اللاقط المغناطيسي"
		],
		en: [
			"yoke",
			"electromagnetic yoke",
			"prod"
		]
	},
	{
		id: "flux-leakage",
		ar: ["تسرب الفيض", "مجال التسرب"],
		en: [
			"flux leakage",
			"leakage field",
			"flux leak"
		]
	},
	{
		id: "demagnetization",
		ar: ["إزالة المغناطيسية", "إزالة التمغنط"],
		en: [
			"demagnetization",
			"demagnetisation",
			"demagnetize",
			"demag"
		]
	},
	{
		id: "eddy-current",
		ar: [
			"تيارات دوامية",
			"التيارات الدوامية",
			"تيار دوامي"
		],
		en: [
			"eddy current",
			"eddy-current",
			"eddy"
		]
	},
	{
		id: "impedance",
		ar: ["ممانعة", "الممانعة المركبة"],
		en: ["impedance", "impedance plane"]
	},
	{
		id: "lift-off",
		ar: ["فجوة الرفع", "مسافة الرفع"],
		en: [
			"lift off",
			"lift-off",
			"liftoff",
			"standoff"
		]
	},
	{
		id: "radiography",
		ar: [
			"تصوير إشعاعي",
			"التصوير الإشعاعي",
			"أشعة سينية",
			"إشعاع"
		],
		en: [
			"radiography",
			"radiographic",
			"radiology",
			"x-ray",
			"gamma"
		]
	},
	{
		id: "isotope",
		ar: ["نظير مشع", "النظائر المشعة"],
		en: [
			"isotope",
			"iridium",
			"ir-192",
			"cobalt",
			"selenium",
			"se-75"
		]
	},
	{
		id: "film",
		ar: [
			"فيلم",
			"أفلام",
			"الفيلم الإشعاعي"
		],
		en: [
			"film",
			"films",
			"radiograph",
			"radiographs"
		]
	},
	{
		id: "density",
		ar: ["كثافة", "الكثافة الضوئية"],
		en: ["density", "optical density"]
	},
	{
		id: "iqi",
		ar: ["مؤشر جودة الصورة"],
		en: [
			"iqi",
			"image quality indicator",
			"penetrameter",
			"penetrameter wire"
		]
	},
	{
		id: "sfd",
		ar: ["مسافة المصدر إلى الفيلم"],
		en: [
			"sfd",
			"source to film distance",
			"source-to-film"
		]
	},
	{
		id: "visual",
		ar: [
			"بصري",
			"الفحص البصري",
			"الرؤية"
		],
		en: [
			"visual",
			"visual testing",
			"vision",
			"visual inspection"
		]
	},
	{
		id: "illumination",
		ar: [
			"إضاءة",
			"الإضاءة",
			"شدة الإضاءة"
		],
		en: [
			"illumination",
			"lux",
			"lighting",
			"foot candle"
		]
	},
	{
		id: "acoustic-emission",
		ar: ["انبعاث صوتي", "الانبعاث الصوتي"],
		en: ["acoustic emission", "emission testing"]
	},
	{
		id: "leak",
		ar: [
			"تسريب",
			"اختبار التسريب",
			"التسرب"
		],
		en: [
			"leak",
			"leak testing",
			"leakage",
			"helium test"
		]
	},
	{
		id: "phased-array",
		ar: ["مصفوفة طورية", "المصفوفات الطورية"],
		en: [
			"phased array",
			"paut",
			"phased-array"
		]
	},
	{
		id: "tofd",
		ar: ["حيود زمن الرحلة"],
		en: [
			"tofd",
			"time of flight diffraction",
			"diffraction"
		]
	},
	{
		id: "dac",
		ar: ["منحنى المسافة والسعة"],
		en: [
			"dac",
			"distance amplitude correction",
			"distance amplitude curve"
		]
	},
	{
		id: "dgs",
		ar: [],
		en: [
			"dgs",
			"distance gain size",
			"avg diagram"
		]
	},
	{
		id: "snell",
		ar: [],
		en: ["snell", "snell law"]
	},
	{
		id: "refraction",
		ar: ["انكسار", "زاوية الانكسار"],
		en: ["refraction", "refracted"]
	},
	{
		id: "reflection",
		ar: ["انعكاس", "الانعكاس"],
		en: [
			"reflection",
			"reflected",
			"echo"
		]
	},
	{
		id: "shear-wave",
		ar: ["موجة قص", "الموجات المستعرضة"],
		en: [
			"shear wave",
			"transverse wave",
			"s-wave"
		]
	},
	{
		id: "longitudinal-wave",
		ar: ["موجة طولية", "الموجات الطولية"],
		en: [
			"longitudinal wave",
			"compression wave",
			"p-wave"
		]
	},
	{
		id: "surface-wave",
		ar: ["موجة سطحية"],
		en: [
			"surface wave",
			"rayleigh",
			"creeping wave"
		]
	},
	{
		id: "welding-process",
		ar: ["عملية اللحام", "طريقة اللحام"],
		en: [
			"smaw",
			"gtaw",
			"gmaw",
			"fcaw",
			"saw",
			"welding process"
		]
	},
	{
		id: "electrode",
		ar: [
			"قطب",
			"أقطاب",
			"مادة الحشو"
		],
		en: [
			"electrode",
			"filler",
			"filler metal"
		]
	},
	{
		id: "groove",
		ar: [
			"شطف",
			"حز",
			"تحضير الحافة"
		],
		en: [
			"groove",
			"bevel",
			"joint preparation"
		]
	},
	{
		id: "root",
		ar: ["جذر اللحام", "الجذر"],
		en: [
			"root",
			"root pass",
			"root gap"
		]
	},
	{
		id: "cap",
		ar: ["وجه اللحام", "التاج"],
		en: [
			"cap",
			"crown",
			"cap pass"
		]
	},
	{
		id: "thickness",
		ar: [
			"سماكة",
			"السماكة",
			"سمك"
		],
		en: ["thickness", "wall thickness"]
	},
	{
		id: "diameter",
		ar: ["قطر", "القطر"],
		en: [
			"diameter",
			"od",
			"nominal diameter"
		]
	},
	{
		id: "pressure-vessel",
		ar: ["وعاء ضغط", "أوعية الضغط"],
		en: [
			"pressure vessel",
			"boiler",
			"vessel"
		]
	},
	{
		id: "pipeline",
		ar: [
			"أنبوب",
			"خط أنابيب",
			"المواسير"
		],
		en: [
			"pipeline",
			"pipe",
			"piping",
			"pipes"
		]
	},
	{
		id: "ffs",
		ar: ["تقييم الصلاحية للخدمة"],
		en: [
			"fitness for service",
			"ffs",
			"remaining life"
		]
	},
	{
		id: "creep",
		ar: ["زحف", "الزحف"],
		en: ["creep"]
	},
	{
		id: "fatigue",
		ar: ["كلال", "إجهاد متكرر"],
		en: ["fatigue", "cyclic loading"]
	},
	{
		id: "hydrogen",
		ar: ["هيدروجين", "الهيدروجين"],
		en: [
			"hydrogen",
			"hydrogen cracking",
			"delayed cracking"
		]
	},
	{
		id: "hardness",
		ar: ["صلادة", "الصلادة"],
		en: [
			"hardness",
			"hardness testing",
			"leeb",
			"rockwell",
			"brinell",
			"vickers"
		]
	},
	{
		id: "tensile",
		ar: ["شد", "إجهاد الشد"],
		en: [
			"tensile",
			"tensile test",
			"yield strength",
			"ultimate strength"
		]
	},
	{
		id: "impact",
		ar: ["صدم", "اختبار الصدم"],
		en: [
			"impact",
			"charpy",
			"izod",
			"toughness"
		]
	},
	{
		id: "microstructure",
		ar: ["بنية مجهرية", "البنية المجهرية"],
		en: [
			"microstructure",
			"metallography",
			"grain structure"
		]
	},
	{
		id: "grain",
		ar: [
			"حبيبة",
			"حبيبات",
			"حدود الحبيبات"
		],
		en: [
			"grain",
			"grains",
			"grain boundary"
		]
	},
	{
		id: "phase",
		ar: [
			"طور",
			"أطوار",
			"مخطط الأطوار"
		],
		en: [
			"phase",
			"phase diagram",
			"transformation"
		]
	},
	{
		id: "austenite",
		ar: ["أوستنيت"],
		en: ["austenite", "austenitic"]
	},
	{
		id: "martensite",
		ar: ["مارتنزيت"],
		en: ["martensite", "martensitic"]
	},
	{
		id: "qualification",
		ar: [
			"تأهيل",
			"التأهيل",
			"تدريب"
		],
		en: [
			"qualification",
			"qualified",
			"training",
			"experience"
		]
	},
	{
		id: "certification",
		ar: [
			"شهادة",
			"اعتماد",
			"الشهادات"
		],
		en: [
			"certification",
			"certificate",
			"certified",
			"accreditation"
		]
	}
];
/** Token -> every other token in its group, including itself. */
function buildSynonymIndex(groups = TERM_GROUPS) {
	const index = /* @__PURE__ */ new Map();
	for (const group of groups) {
		const members = [...group.ar, ...group.en];
		for (const raw of members) {
			const tokens = raw.split(/\s+/).filter(Boolean);
			if (tokens.length !== 1) continue;
			const key = tokens[0];
			const bucket = index.get(key) ?? [];
			for (const other of members) if (!bucket.includes(other)) bucket.push(other);
			index.set(key, bucket);
		}
	}
	return index;
}
/** Multi-word entries, matched against the normalised query as a phrase. */
function buildPhraseIndex(groups = TERM_GROUPS) {
	const phrases = [];
	for (const group of groups) {
		const members = [...group.ar, ...group.en];
		for (const raw of members) {
			if (!raw.includes(" ")) continue;
			phrases.push({
				phrase: raw,
				expansions: members.filter((member) => member !== raw)
			});
		}
	}
	return phrases.sort((a, b) => b.phrase.length - a.phrase.length);
}
//#endregion
//#region src/ai/search.ts
/**
* Lexical search over the library (BM25) with a bilingual thesaurus.
*
* The "semantic search" box in the UI was an input with no handler: it rendered
* and did nothing. This module replaces it with retrieval that actually works
* offline, on GitHub Pages, with no API key and no network call.
*
* Trade-off, stated plainly: this is retrieval by terms, not by vectors. It
* cannot match a paraphrase that shares no vocabulary. It handles the cases the
* library actually gets wrong today — Arabic query against English text,
* plurals, abbreviations (HAZ, IQI, PAUT), and long questions pasted into a
* search box — via normalisation and a curated thesaurus. When an embedding
* key exists the same interface can be backed by vectors without touching the
* callers.
*/
var AR_DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
var CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
var AR_STOP = /* @__PURE__ */ new Set([
	"من",
	"في",
	"على",
	"عن",
	"الى",
	"مع",
	"هذا",
	"هذه",
	"ذلك",
	"تلك",
	"التي",
	"الذي",
	"الذين",
	"ما",
	"هو",
	"هي",
	"هل",
	"ثم",
	"او",
	"ان",
	"كان",
	"كانت",
	"يكون",
	"لا",
	"لم",
	"لن",
	"قد",
	"كل",
	"بعض",
	"بين",
	"عند",
	"بعد",
	"قبل",
	"حتى",
	"كما",
	"اي",
	"يا",
	"انه",
	"انها",
	"هناك",
	"كيف",
	"لماذا",
	"متى",
	"اين",
	"ماذا",
	"وما",
	"ومن",
	"وفي",
	"وعلى",
	"الى",
	"عليه",
	"عليها",
	"يمكن",
	"يجب",
	"يتم",
	"تم",
	"تمت",
	"هو",
	"هي",
	"اذا",
	"إذ",
	"عندما",
	"حيث",
	"لكن",
	"بل"
]);
var EN_STOP = /* @__PURE__ */ new Set([
	"the",
	"a",
	"an",
	"of",
	"and",
	"or",
	"to",
	"in",
	"on",
	"at",
	"for",
	"with",
	"is",
	"are",
	"was",
	"were",
	"be",
	"been",
	"being",
	"what",
	"how",
	"why",
	"when",
	"which",
	"who",
	"that",
	"this",
	"these",
	"those",
	"it",
	"its",
	"as",
	"by",
	"from",
	"can",
	"could",
	"should",
	"would",
	"do",
	"does",
	"did",
	"not",
	"but",
	"if",
	"then",
	"than",
	"about",
	"into",
	"over",
	"under",
	"between",
	"during",
	"before",
	"after",
	"i",
	"you",
	"we",
	"they",
	"he",
	"she",
	"please",
	"explain",
	"tell",
	"give",
	"show",
	"want",
	"need",
	"there",
	"their",
	"also",
	"more",
	"most"
]);
/** Arabic → canonical form: no diacritics, unified letters, ASCII digits. */
function normaliseArabic(input) {
	return input.replace(CONTROL, " ").replace(AR_DIACRITICS, "").replace(/\u0640/g, "").replace(/[\u0623\u0625\u0622\u0671]/g, "ا").replace(/\u0649/g, "ي").replace(/\u0629/g, "ه").replace(/\u0624/g, "و").replace(/\u0626/g, "ي").replace(/[\u0660-\u0669]/g, (digit) => String(digit.charCodeAt(0) - 1632)).replace(/[\u06F0-\u06F9]/g, (digit) => String(digit.charCodeAt(0) - 1776));
}
/** Light, deliberately conservative stemming. Precision beats recall here. */
function stem(token) {
	let value = token;
	if (/^[\u0600-\u06FF]/.test(value)) {
		if (value.length > 3 && value.startsWith("ال")) value = value.slice(2);
		if (value.length > 4 && value.endsWith("ات")) value = value.slice(0, -2);
		return value;
	}
	if (value.length > 3 && value.endsWith("'s")) value = value.slice(0, -2);
	if (value.length > 4 && value.endsWith("ies")) value = `${value.slice(0, -3)}y`;
	else if (value.length > 4 && value.endsWith("es")) value = value.slice(0, -2);
	else if (value.length > 4 && value.endsWith("s") && !value.endsWith("ss")) value = value.slice(0, -1);
	return value;
}
function tokenize(text) {
	if (!text) return [];
	const raw = normaliseArabic(text).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
	const tokens = [];
	for (const item of raw) {
		if (item.length < 2) continue;
		if (/^[0-9]+$/.test(item) && item.length < 2) continue;
		if (AR_STOP.has(item) || EN_STOP.has(item)) continue;
		const stemmed = stem(item);
		if (!stemmed || AR_STOP.has(stemmed) && stemmed !== item) continue;
		tokens.push(stemmed);
	}
	return tokens;
}
var K1 = 1.45;
var B = .72;
var TITLE_BOOST = 2.4;
function countTerms(tokens) {
	const tf = /* @__PURE__ */ new Map();
	for (const token of tokens) tf.set(token, (tf.get(token) ?? 0) + 1);
	return tf;
}
function buildIndex(documents, groups) {
	const indexed = [];
	const df = /* @__PURE__ */ new Map();
	let totalLength = 0;
	for (const document of documents) {
		const bodyTokens = tokenize(`${document.text.ar}\n${document.text.en}\n${document.section.ar} ${document.section.en}`);
		const titleTokens = tokenize(`${document.title.ar} ${document.title.en}`);
		const tf = countTerms(bodyTokens);
		for (const [term] of tf) df.set(term, (df.get(term) ?? 0) + 1);
		const titleTf = countTerms(titleTokens);
		for (const [term] of titleTf) if (!tf.has(term)) df.set(term, (df.get(term) ?? 0) + 1);
		indexed.push({
			document,
			tf,
			titleTf,
			length: Math.max(1, bodyTokens.length)
		});
		totalLength += Math.max(1, bodyTokens.length);
	}
	return {
		documents: indexed,
		df,
		averageLength: indexed.length ? totalLength / indexed.length : 1,
		synonyms: buildSynonymIndex(groups),
		phrases: buildPhraseIndex(groups).map((entry) => ({
			...entry,
			phrase: normaliseArabic(entry.phrase).toLowerCase()
		}))
	};
}
var cachedIndex = null;
function getLibraryIndex() {
	if (!cachedIndex) cachedIndex = buildIndex(getCorpus());
	return cachedIndex;
}
/** Query → weighted terms, expanding through the thesaurus. */
function expandQuery(query, index) {
	const base = tokenize(query);
	const weighted = /* @__PURE__ */ new Map();
	const add = (term, weight, source) => {
		const clean = stem(term.trim());
		if (!clean) return;
		const existing = weighted.get(clean);
		if (!existing || existing.weight < weight) weighted.set(clean, {
			term: clean,
			weight,
			source
		});
	};
	for (const token of base) add(token, 1, "query");
	for (const token of base) {
		const expansions = index.synonyms.get(token);
		if (!expansions) continue;
		for (const expansion of expansions) for (const part of tokenize(expansion)) add(part, .55, "synonym");
	}
	const normalisedQuery = ` ${tokenize(query).join(" ")} `;
	const rawNormalised = ` ${normaliseArabic(query).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()} `;
	for (const entry of index.phrases) {
		const phraseNormalised = ` ${entry.phrase.replace(/[^\p{L}\p{N}]+/gu, " ").trim()} `;
		if (!phraseNormalised.trim() || !(normalisedQuery.includes(phraseNormalised) || rawNormalised.includes(phraseNormalised))) continue;
		for (const expansion of entry.expansions) for (const part of tokenize(expansion)) add(part, .5, "phrase");
	}
	return [...weighted.values()];
}
function idf(index, term) {
	const total = index.documents.length;
	const df = index.df.get(term) ?? 0;
	return Math.log(1 + (total - df + .5) / (df + .5));
}
/** The sentence with the most query terms, trimmed for display. */
function extractSnippet(text, terms, maxChars = 260) {
	const clean = (text || "").replace(/\s+/g, " ").trim();
	if (!clean) return "";
	if (terms.length === 0) return clean.slice(0, maxChars);
	const sentences = clean.split(/(?<=[.!?؟\n])\s+/).filter(Boolean);
	let best = "";
	let bestScore = 0;
	for (const sentence of sentences) {
		const tokens = new Set(tokenize(sentence));
		let score = 0;
		for (const term of terms) if (tokens.has(term)) score += 1;
		if (score > bestScore) {
			bestScore = score;
			best = sentence;
		}
	}
	const chosen = best || clean;
	if (chosen.length <= maxChars) return chosen;
	return `${chosen.slice(0, maxChars - 1).trimEnd()}…`;
}
function searchLibrary(query, options = {}) {
	const index = options.index ?? getLibraryIndex();
	const limit = options.limit ?? 6;
	const minScore = options.minScore ?? 4.2;
	const kinds = options.kinds;
	const terms = expandQuery(query, index);
	if (terms.length === 0) return {
		query,
		hits: [],
		confident: false,
		indexed: index.documents.length,
		terms: []
	};
	const baseSet = new Set(terms.filter((term) => term.weight >= 1).map((term) => term.term));
	const normalisedQuery = normaliseArabic(query).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
	const hits = [];
	for (const entry of index.documents) {
		if (kinds && !kinds.includes(entry.document.kind)) continue;
		let score = 0;
		const matched = [];
		for (const term of terms) {
			const key = term.term;
			const body = entry.tf.get(key) ?? 0;
			const title = entry.titleTf.get(key) ?? 0;
			if (body === 0 && title === 0) continue;
			matched.push(key);
			const weight = idf(index, key);
			const norm = K1 * (.28 + B * entry.length / index.averageLength);
			score += term.weight * weight * (body * 2.45) / (body + norm);
			if (title > 0) score += term.weight * weight * TITLE_BOOST;
		}
		if (score <= 0) continue;
		if (normalisedQuery.length >= 4) {
			const titleText = normaliseArabic(`${entry.document.title.ar} ${entry.document.title.en}`).toLowerCase();
			const bodyText = normaliseArabic(`${entry.document.text.ar} ${entry.document.text.en}`).toLowerCase();
			if (titleText.includes(normalisedQuery)) score += 3;
			else if (bodyText.includes(normalisedQuery)) score += 1.2;
		}
		const baseMatched = matched.filter((term) => baseSet.has(term)).length;
		const rareMatch = matched.some((term) => baseSet.has(term) && (index.df.get(term) ?? 0) <= 2);
		if (baseSet.size > 1) score *= 1 + .55 * (baseMatched / baseSet.size);
		hits.push({
			document: entry.document,
			score,
			matched,
			baseMatched,
			rareMatch,
			snippet: {
				ar: extractSnippet(entry.document.text.ar, matched),
				en: extractSnippet(entry.document.text.en, matched)
			}
		});
	}
	hits.sort((left, right) => right.score - left.score || left.document.id.localeCompare(right.document.id));
	const top = hits.slice(0, limit);
	const best = top[0];
	return {
		query,
		hits: top,
		confident: Boolean(best) && best.score >= minScore && (best.baseMatched >= 2 || best.rareMatch || best.score >= minScore * 2.2),
		indexed: index.documents.length,
		terms: [...baseSet]
	};
}
//#endregion
export { targetOf as a, NDE_ED_EDITORIAL_DATE as c, courseAssessment as d, courseMinutes as f, NDE_ED_SOURCE_MAP as h, getCorpusStats as i, NDE_ED_LESSONS as l, NDE_ED_SOURCES as m, searchLibrary as n, NDE_ED_ATTRIBUTION as o, getSource as p, getCorpus as r, NDE_ED_COURSES as s, buildIndex as t, NDE_ED_TOTAL_MINUTES as u };
