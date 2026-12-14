// Procedure knowledge base: what to expect and what to do. Patient education only, never medical advice.
// Every entry cites dated patient-education sources from major heart centers or national bodies (see SRC).
// Demo content. A real practice replaces it with its own protocols, and a physician approves every line.
(function(){
const SRC={
 cc_dev:['Cleveland Clinic, Implant Site Care (device recovery)','https://my.clevelandclinic.org/departments/heart/patient-education/recovery-care/arrhythmias-procedures-devices/device-recovery'],
 nhlbi_icd:['NHLBI, Living With a Defibrillator','https://www.nhlbi.nih.gov/health/defibrillators/living-with'],
 piedmont:['Piedmont, Post Pacemaker Instructions','https://www.piedmont.org/services/heart-care/heart-care-services/afib-care/post-pacemaker-instructions'],
 cc_cath:['Cleveland Clinic, After Your Cardiac Catheterization','https://my.clevelandclinic.org/departments/heart/patient-education/recovery-care/interventional-procedures/after-your-cardiac-catheterization'],
 uw_fem:['UW Medicine, After Your Left Heart Cath (groin), 2024','https://healthonline.washington.edu/sites/default/files/record_pdfs/After-Your-Left-Heart-Catheterization-Femoral-Groin.pdf'],
 uw_rhc:['UW Medicine, Right Heart Catheterization, June 2024','https://healthonline.washington.edu/sites/default/files/record_pdfs/Right-Heart-Catheterization-Northwest.06.27.2024_a11y.pdf'],
 cc_abl:['Cleveland Clinic, Catheter Ablation Discharge Instructions','https://my.clevelandclinic.org/departments/heart/patient-education/hvti-resources/catheter-ablation-discharge-instructions'],
 hf_tee:['Henry Ford Health, TEE and Cardioversion, January 2025','https://henryford.com/-/media/files/henry-ford/services/heart-imaging/transesophageal-echocardiogram-dccv_final-12025.pdf'],
 cc_dccv:['Cleveland Clinic, Cardioversion Patient Instructions','https://my.clevelandclinic.org/departments/heart/patient-education/hvti-resources/cardioversion'],
 uw_laac:['UW Medicine, At Home After Transcatheter LAAC (Watchman)','https://healthonline.washington.edu/sites/default/files/record_pdfs/At-Home-After-Transcatheter-LAAC.pdf'],
 msk_ilr:['Memorial Sloan Kettering, About Your Implantable Loop Recorder','https://www.mskcc.org/cancer-care/patient-education/about-your-implantable-loop-recorder'],
 cc_postcath:['Cleveland Clinic, Post-Catheterization Instructions','https://my.clevelandclinic.org/departments/heart/patient-education/hvti-resources/post-catheterization-instructions'],
 cc_home:['Cleveland Clinic, Going Home After Your Interventional Procedure','https://my.clevelandclinic.org/heart/home-recovery/interventional-procedures/after-your-interventional-procedure.aspx'],
 krames_hem:['Krames (NYU Langone Health library), Bleeding or Hematoma After Cardiac Catheterization','https://nyulangoneib.staywellsolutionsonline.com/Library/Encyclopedia/22,116801en'],
 asnc:['American Society of Nuclear Cardiology, Nuclear Stress Tests, August 2025','https://www.asnc.org/wp-content/uploads/2025/08/ASNC_Nuclear-Stress-Tests_What-You-Need-to-Know_FINAL.pdf'],
 asa:['ASA and multisociety guidance on GLP-1 medicines before sedation, 2024 (summary in Cleveland Clinic Journal of Medicine, April 2025)','https://www.ccjm.org/content/92/4/209.full.pdf'],
 ucsf_echo:['UCSF Health, Echocardiogram (reviewed May 2025)','https://www.ucsfhealth.org/care/medical-tests/echocardiogram'],
 aha_holter:['American Heart Association, Holter Monitor','https://www.heart.org/en/health-topics/arrhythmia/symptoms-diagnosis--monitoring-of-arrhythmia/holter-monitor']
};
const FAST='• Your nurse gives you your exact eating and drinking cutoff. Don\'t go by general rules. It\'s different for each person and procedure.';
const NURSE='• A nurse calls before your procedure with your exact instructions, including your eating and drinking cutoff and arrival time.';
const MEDS='• Your care team tells you which medicines to take or pause, especially blood thinners, diabetes medicines (including weekly shots like Ozempic or Mounjaro) and water pills. Don\'t change anything on your own.';
const DRIVER='• You\'ll get relaxing medicine, so an adult must drive you home. Bring your medicine list, photo ID and insurance card.';
const BLEED='Watch the site. A small bruise or a soft lump about the size of a quarter is common.\nA lump that grows fast, or turns hard, tight and very painful: lie flat, press firmly on it, and call 911.\nAfter a groin procedure, new back, side or belly pain, or feeling weak, dizzy or faint: call 911. Bleeding can happen under the skin where you can\'t see it.\nA lump bigger than a grape at the wrist or a golf ball at the groin that isn\'t growing: call your care team the same day.\nIf the site bleeds on the outside, lie flat and press firmly on it. If it hasn\'t stopped in 10 minutes, or there\'s a lot of blood, keep pressing and call 911. Don\'t drive yourself.';
const P={
 pm:{name:'Pacemaker implant',k:['pacemaker','micra','leadless','generator change','battery change'],src:['cc_dev','piedmont','nhlbi_icd'],
  before:[NURSE,MEDS,'• Shower the night before or that morning with the soap your nurse names. No lotion on your chest.',DRIVER].join('\n'),
  day:'• You\'re awake but relaxed with IV medicine, and the skin is numbed.\n• The doctor makes a small cut below the collarbone, guides thin wires through a vein to your heart, and places the device under the skin.\n• Plan on most of the day. Some people stay one night.\n• You get a temporary device ID card before you leave.\n• A leadless pacemaker goes in through a vein in the groin instead, with no chest cut.',
  after:'• Keep the incision clean and dry. No creams or lotions. Showers usually start about 5 days after.\n• For about 6 weeks, don\'t lift more than 10 lb with the arm on the device side. Many offices also ask you not to raise that arm above your shoulder for the first weeks.\n• Skip golf, swimming, tennis and heavy pushing or pulling until your doctor clears you.\n• No driving for at least 1 week, or until your doctor says.\n• Hold your cell phone to the ear on the other side and keep it about 6 inches from the device. Show your ID card at airport security.\n• Your permanent ID card comes by mail in about 6 to 8 weeks.\n• You\'ll have a device check within about 6 weeks, then checks from home with a remote monitor.',
  call:'Call your care team if the incision gets red, warm or swollen, drains or opens. Also call for a fever of 100.4°F or higher, or if the arm on that side swells.'},
 icd:{name:'ICD (defibrillator) implant',k:['icd','defibrillator','s-icd','subcutaneous icd','shock','shocked'],src:['cc_dev','nhlbi_icd'],
  before:[NURSE,MEDS,DRIVER,'• Bring an overnight bag. Some people stay one night.'].join('\n'),
  day:'• Much like a pacemaker, with a slightly larger device. A subcutaneous ICD sits under the skin on your left side with no wires in the heart.\n• You may be fully asleep, especially if the team tests the device.\n• Many people go home the same day or the next morning.',
  after:'• Same incision care and arm limits as a pacemaker: keep it clean and dry, and no lifting over 10 lb with that arm for about 6 weeks.\n• Driving rules are stricter with an ICD and depend on why you got it and on state law. Your doctor tells you when you can drive. Commercial driving usually isn\'t allowed with an ICD. Ask your doctor what applies to you.\n• Phone on the other ear, about 6 inches from the device. Show your ID card at airport security.\n• Device checks every few months, often from home with a remote monitor.\n• If you get one shock and feel fine afterward, call our office that day.',
  call:'Call your care team if the incision gets red, warm, swollen or drains, if you have a fever of 100.4°F or higher, or after any shock, even if you feel fine.\nMore than one shock, or you don\'t feel well after a shock: call 911.'},
 lhc:{name:'Heart cath (left heart cath or angiogram)',k:['left heart cath','heart cath','cath','angiogram','angiography','stent','angioplasty','pci'],src:['cc_cath','uw_fem','cc_postcath','cc_home','krames_hem'],
  before:[NURSE,'• Tell your care team if you\'ve ever reacted to X-ray dye or iodine.',MEDS,DRIVER,'• Bring an overnight bag in case a stent is placed and you stay one night.'].join('\n'),
  day:'• You\'re awake but relaxed, and the wrist or groin is numbed.\n• A thin tube goes to your heart and dye shows your arteries on X-ray. A warm flush from the dye is common.\n• If the doctor finds a blockage, a stent may be placed during the same visit.\n• Wrist: a tight band stays on for a few hours and you can sit up soon. Groin: you lie flat for a few hours.\n• Plan on most of the day.',
  after:'• Take the bandage off the next morning and shower. Keep the site clean and dry. No baths, hot tubs or swimming for 1 week.\n• Wrist: avoid hard activity and sports for about 2 days.\n• Groin: no lifting over 10 lb and no heavy pushing or pulling for 5 to 7 days. Don\'t strain on the toilet. Take stairs slowly.\n• A bruise, or a soft lump about the size of a quarter, is common.\n• Most people can drive again about 24 hours later.\n• Drink plenty of water to flush out the dye, unless you\'re on a fluid limit.\n• Got a stent? Never stop your blood thinner pills unless your cardiologist tells you to.',
  call:BLEED+'\nCall your care team for redness, drainage, a fever of 100.4°F or higher, or a bruise or lump that keeps changing.\nA hand or leg that turns cold, pale or numb: call 911.'},
 rhc:{name:'Right heart cath',k:['right heart cath','right heart','swan','pulmonary pressure'],src:['uw_rhc','krames_hem'],
  before:'• A nurse calls 3 to 7 days before with your exact instructions.\n'+FAST+'\n'+MEDS+'\n• If you get relaxing medicine, you need an adult to drive you home.',
  day:'• A thin tube goes into a vein, usually in your neck or upper arm, and measures the pressures in your heart and lungs.\n• You\'re awake with numbing medicine, sometimes with light sedation. You may feel pressure, but it shouldn\'t hurt.\n• Most people go home the same day.',
  after:'• Rest quietly the first 24 hours. Avoid hard activity, housework and gardening for 2 days.\n• Take the dressing off after 24 hours and shower. No baths, hot tubs or swimming for 5 days.\n• Soreness for 1 to 2 days is common. Bruising can take 2 to 3 weeks to fade.\n• No driving for 24 hours if you had sedation. Ask your care team what to take for soreness.',
  call:BLEED+'\nCall your care team for redness, drainage, a fever of 100.4°F or higher, or pain that keeps getting worse.'},
 abl:{name:'Ablation (AFib, flutter or SVT)',k:['ablation','pfa','pulsed field','cryo','pvi','pvai'],src:['cc_abl','krames_hem'],
  before:[NURSE,'• Blood thinners matter a lot for this procedure. Some people must not miss a single dose; others pause for a short time. Do exactly what your care team says, and tell them if you missed any.','• Some people have a CT scan or TEE first.',DRIVER,'• Bring an overnight bag. Some people stay one night.'].join('\n'),
  day:'• You\'re usually asleep or deeply sedated.\n• Thin tubes go through veins in the groin to find and treat the spot causing the rhythm problem.\n• It often takes a few hours, then you lie flat for a few hours.',
  after:'• No driving for 24 hours.\n• Shower the next day. No baths or swimming for 5 days.\n• For the first week, don\'t lift more than 10 lb and avoid heavy pushing or pulling. Walk as much as you can.\n• For 4 to 6 weeks, extra beats, a racing feeling, a short return of the old rhythm, mild tiredness or slight breathlessness can happen while the heart heals. Let your care team know if it\'s severe or lasts longer than 6 weeks.\n• Keep taking your blood thinner exactly as prescribed.',
  call:BLEED+'\nCall your care team for a fever of 100.4°F or higher, or a site that drains, opens, or gets red, warm or swollen.\nIn the weeks after, a fever of 100.4°F or higher with trouble swallowing, chest pain or stroke signs: call 911.'},
 tee:{name:'TEE (echo through the throat)',k:['tee','transesophageal','esophageal echo','throat echo'],src:['hf_tee'],
  before:FAST+'\n• No alcohol for 24 hours before.\n'+MEDS+'\n• You need an adult to drive you home. Arrive about 1 hour early, and bring glasses, a case and your CPAP if you use one.',
  day:'• Your throat is numbed and you get sleep medicine through an IV.\n• A thin probe passes down your throat to picture your heart from behind.\n• Plan on about 3 to 4 hours at the hospital.',
  after:'• Don\'t eat or drink until the numbness wears off, often about an hour. Start with sips of water.\n• A sore throat for a day or two is common.\n• No driving the rest of the day.',
  call:'Call your care team for trouble swallowing or throat pain that gets worse, or a fever of 100.4°F or higher.\nVomiting blood: call 911.'},
 dccv:{name:'Cardioversion',k:['cardioversion','dccv','reset my heart','shock my heart back'],src:['cc_dccv','hf_tee'],
  before:FAST+'\n• If you take a blood thinner, ask your nurse how to take it on procedure day, and tell your care team right away if you\'ve missed any doses.\n• No lotion, powder or deodorant on your chest or back, so the pads stick.\n'+DRIVER,
  day:'• You\'re asleep for a few minutes with IV medicine.\n• Pads on your chest and back deliver a quick shock to reset the rhythm. Some people have a TEE first.\n• Plan on 4 to 6 hours at the hospital.',
  after:'• No driving for 24 hours.\n• You may feel drowsy, and your chest may be tender for a few days.\n• Keep taking your blood thinner exactly as prescribed, even if your rhythm feels normal.',
  call:'Call your care team if the old rhythm seems to be back, or the skin under the pads blisters.'},
 laac:{name:'Watchman (LAAO)',k:['watchman','laao','laac','appendage'],src:['uw_laac','krames_hem'],
  before:'• You\'ll have a CT scan or TEE first to size the device.\n'+NURSE+'\n'+MEDS+'\n• You\'re asleep for this one. Bring an overnight bag, since most people stay one night, and an adult to drive you home.',
  day:'• A tube goes through a vein in the groin to the heart, and a small device closes off the pouch where clots tend to form.\n• The procedure itself is usually about an hour.',
  after:'• For 1 week, don\'t lift, push or pull more than 10 lb, including kids, pets and groceries. No yard work, and don\'t strain on the toilet.\n• No baths, hot tubs or swimming for 1 week.\n• Most people can drive about 48 hours after going home.\n• Stay on your blood thinner plan until your 45-day TEE shows the device has sealed. Your team decides when it changes.\n• Tell your dentist about the device. Many heart teams want antibiotics before dental work for the first 6 months. Your care team tells you if you need them.\n• Follow-up: a nurse call in the first few days, a visit with TEE at about 45 days, and an echo at 1 year.',
  call:BLEED+'\nCall your care team for redness, warmth, new drainage, or a fever of 100.4°F or higher.'},
 ilr:{name:'Loop recorder',k:['loop recorder','ilr','linq','reveal','heart monitor implant'],src:['msk_ilr'],
  before:'• Usually just numbing medicine at the site. Your nurse tells you about eating and medicines.\n• Bring someone to take you home.',
  day:'• A tiny monitor goes under the skin of your left upper chest through a small cut.\n• It takes about 30 to 60 minutes and you go home the same day.',
  after:'• Keep the bandage dry for 2 to 3 days, then take it off. Cover it to shower until then.\n• Stitches dissolve, and skin glue peels off in about a week.\n• You can do all your normal activities.\n• Your care team sets up the home monitor or phone app that sends your recordings. Carry your device card. Tell your care team before any MRI.',
  call:'Call your care team for a fever of 100.4°F or higher, bleeding, or swelling, pain or redness that gets worse.'},
 stress:{name:'Stress test',k:['stress test','nuclear','treadmill','lexiscan','regadenoson','myoview','pet scan'],src:['asnc'],
  before:'• No caffeine for 12 to 24 hours, including decaf, tea, soda, energy drinks and chocolate.\n• Your nurse gives you your exact eating and drinking cutoff, and tells you about your medicines.\n• Some heart medicines are paused for a day or two, but only if your doctor says so. If you take insulin or diabetes pills, ask how to adjust.\n• Wear comfortable clothes and walking shoes. No smoking or vaping that day.',
  day:'• Stickers on your chest track your heart while you walk on a treadmill that gets faster and steeper. If you can\'t walk, IV medicine does the work instead.\n• A nuclear test adds a small tracer injection and pictures before and after. A 1-day nuclear test takes about 4 to 5 hours.\n• Tell staff right away about chest pain, shortness of breath or dizziness.',
  after:'• You can usually go back to normal activities.\n• After a nuclear test, drink plenty of fluids and avoid close contact with babies, young children and pregnant women for the rest of the day.\n• Your ordering doctor goes over the results with you.',
  call:'Call your care team with questions about your results or rescheduling.'},
 echo:{name:'Echocardiogram',k:['echocardiogram','echo','ultrasound of my heart','heart ultrasound'],src:['ucsf_echo'],
  before:'• No special prep for a standard echo. Eat and take your medicines as usual unless your care team tells you otherwise.\n• Wear a top that\'s easy to take off. (A TEE, through the throat, is different and needs fasting.)',
  day:'• You lie on your back or left side while a tech moves a wand with gel over your chest. You may be asked to breathe a certain way.\n• It doesn\'t hurt and uses no radiation.',
  after:'• Go right back to your normal day. Your doctor shares the results.',
  call:'Call your care team with questions about your results or rescheduling.'},
 holter:{name:'Holter or event monitor',k:['holter','event monitor','zio','patch monitor','heart monitor','wear a monitor'],src:['aha_holter'],
  before:'• Shower before your visit. A Holter monitor can\'t get wet, so no showers, baths or swimming while you wear it.\n• Wear a loose top.',
  day:'• Small stickers go on your chest and wire to a small recorder. A Holter usually records for 24 to 48 hours or more. Some patch and event monitors are worn longer, and your care team tells you how long.\n• Keep a diary: write the time, what you were doing, and any symptoms like a racing heartbeat or dizziness.\n• Stay away from large magnets, metal detectors and high-voltage areas while you wear it.',
  after:'• Return or mail the monitor as instructed. Results usually take 1 to 2 weeks after we get it back.',
  call:'Call your care team if the patch falls off or the skin under it gets very irritated.'}
};

const EMERGENCY_SIGNS='Call 911 for chest pain or pressure, trouble breathing, fainting, or stroke signs (face drooping, arm weakness, trouble speaking).';
const EMERGENCY='If you feel this is a medical emergency, call 911 now.';
const FIRST='Your care team\'s written instructions always come first. If anything here is different from what they told you, follow them.';
const KB={SRC,P,EMERGENCY,EMERGENCY_SIGNS,FIRST};
if(typeof module!=='undefined')module.exports=KB; else window.KB=KB;
})();
