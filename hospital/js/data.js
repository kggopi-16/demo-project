/* ==========================================================================
   MEDICARE HOSPITAL — Demo data
   All names, credentials, prices, availability, contact details and reviews
   in this file are fictional sample content for a frontend demonstration.
   ========================================================================== */
(function () {
  'use strict';

  const departments = [
    {
      id: 'cardiology',
      name: 'Cardiology',
      icon: 'heart',
      short: 'Advanced heart care, from prevention and diagnosis to interventional procedures.',
      description: 'Our cardiology team evaluates and treats high blood pressure, coronary artery disease, heart rhythm problems and heart failure with evidence-based, patient-centred care.',
      highlights: ['Angiography and stenting (demo)', 'Heart failure and rhythm clinic', 'Preventive cardiology assessments']
    },
    {
      id: 'neurology',
      name: 'Neurology',
      icon: 'brain',
      short: 'Specialist care for stroke, epilepsy, headache, movement disorders and nerve conditions.',
      description: 'Our neurologists diagnose and manage disorders of the brain, spinal cord and nerves with careful assessment, modern imaging and a clear care plan for every patient.',
      highlights: ['Stroke prevention and recovery', 'Epilepsy and headache clinic', 'Nerve and muscle assessments']
    },
    {
      id: 'orthopaedics',
      name: 'Orthopaedics',
      icon: 'bone',
      short: 'Joint replacement, sports injury care, spine and fracture treatment for every age.',
      description: 'From minor sprains to complex joint replacement, our orthopaedic team combines precise diagnosis with physiotherapy and rehabilitation for a faster, safer recovery.',
      highlights: ['Knee and hip replacement (demo)', 'Sports injury and arthroscopy', 'Fracture and spine care']
    },
    {
      id: 'general-medicine',
      name: 'General Medicine',
      icon: 'stethoscope',
      short: 'Whole-person primary care for fever, infections, diabetes, blood pressure and long-term health.',
      description: 'Our general physicians are your first point of contact for everyday illness and long-term conditions. We focus on early detection, clear advice and coordinated specialist referrals.',
      highlights: ['Diabetes and blood pressure care', 'Infections and fever clinic', 'Preventive health assessments']
    },
    {
      id: 'paediatrics',
      name: 'Paediatrics',
      icon: 'baby',
      short: 'Gentle, family-centred care for newborns, children and adolescents.',
      description: 'Our paediatricians support your child through every stage, from newborn checks and vaccinations to growth monitoring, childhood illness and specialist referrals.',
      highlights: ['Newborn and growth checks (demo)', 'Childhood vaccination advice', 'Asthma and allergy care']
    },
    {
      id: 'dermatology',
      name: 'Dermatology',
      icon: 'sparkles',
      short: 'Medical and cosmetic skin care for acne, allergies, pigmentation, hair loss and more.',
      description: 'Our dermatologists treat skin, hair and nail conditions with a calm, confidential approach. Treatment plans may include topical therapy, minor procedures and skin health advice.',
      highlights: ['Acne and pigmentation care', 'Allergy and eczema clinic', 'Hair and nail assessments']
    },
    {
      id: 'gynaecology',
      name: 'Gynaecology',
      icon: 'flower',
      short: "Complete women's health, from routine screening and pregnancy care to fertility support.",
      description: 'Our gynaecology team offers respectful, private care for every stage of a woman\'s life, including menstrual health, pregnancy, menopause and fertility counselling.',
      highlights: ['Pregnancy and antenatal care (demo)', 'Routine women\'s health screening', 'Fertility and menopause support']
    },
    {
      id: 'ent',
      name: 'ENT',
      icon: 'ear',
      short: 'Ear, nose, throat and sinus care for children and adults, including endoscopic surgery.',
      description: 'Our ENT specialists treat hearing problems, sinus disease, throat conditions, voice changes and balance disorders with medical and minimally invasive surgical options.',
      highlights: ['Sinus and nasal endoscopy (demo)', 'Hearing and balance assessments', 'Tonsil and voice care']
    },
    {
      id: 'ophthalmology',
      name: 'Ophthalmology',
      icon: 'eye',
      short: 'Comprehensive eye care, cataract surgery, retina services and vision screening.',
      description: 'Our eye care team protects your sight with thorough eye examinations, modern cataract and retina services, and early treatment for glaucoma and diabetic eye disease.',
      highlights: ['Cataract assessment and surgery (demo)', 'Retina and diabetic eye clinic', 'Vision and glaucoma screening']
    },
    {
      id: 'dental-care',
      name: 'Dental Care',
      icon: 'tooth',
      short: 'Preventive, restorative and cosmetic dentistry in a calm, modern setting.',
      description: 'Our dental team helps you keep a healthy smile with gentle check-ups, fillings, root canal treatment, implants and cosmetic dentistry in a comfortable, sterile environment.',
      highlights: ['Dental implants and crowns (demo)', 'Root canal and restorative care', 'Scaling, polishing and whitening']
    },
    {
      id: 'oncology',
      name: 'Oncology',
      icon: 'ribbon',
      short: 'Compassionate cancer care with multidisciplinary treatment planning and supportive services.',
      description: 'Our oncology team brings together specialists to plan each person\'s care with dignity, clear communication and access to chemotherapy, counselling and follow-up support.',
      highlights: ['Multidisciplinary tumour board (demo)', 'Chemotherapy day care', 'Supportive and palliative care']
    },
    {
      id: 'radiology',
      name: 'Radiology',
      icon: 'scan',
      short: 'Accurate imaging through digital X-ray, ultrasound, CT, MRI and interventional radiology.',
      description: 'Our radiology department delivers clear, timely reports using modern equipment and low-dose techniques, with a focus on patient comfort and safety at every scan.',
      highlights: ['MRI, CT and digital X-ray (demo)', 'Ultrasound and Doppler studies', 'Image-guided procedures']
    }
  ];

  const doctors = [
    {
      id: 'dr-arjun-mehta',
      name: 'Dr. Arjun Mehta',
      department: 'cardiology',
      specialization: 'Interventional Cardiology',
      qualification: 'MBBS, MD (Medicine), DM (Cardiology) — demo credentials',
      experience: 16,
      fee: 140,
      availability: 'Available Today (Demo)',
      image: 'assets/images/doctor-arjun-mehta.jpg',
      languages: 'English, Hindi, Spanish (demo)',
      opd: 'Mon, Wed, Fri · 10:00 AM – 2:00 PM (demo)',
      bio: 'Dr. Arjun Mehta is a fictional interventional cardiologist with a special interest in coronary artery disease, angioplasty planning and long-term heart health. He is known in this demo profile for explaining treatment options clearly to patients and their families.',
      expertise: ['Coronary angiography', 'Angioplasty and stenting', 'Hypertension management', 'Heart failure care'],
      featured: true
    },
    {
      id: 'dr-elena-vasquez',
      name: 'Dr. Elena Vasquez',
      department: 'neurology',
      specialization: 'Stroke & Epilepsy Care',
      qualification: 'MBBS, MD (Neurology), Fellowship in Stroke — demo credentials',
      experience: 14,
      fee: 160,
      availability: 'Available Today (Demo)',
      image: 'assets/images/doctor-elena-vasquez.jpg',
      languages: 'English, Spanish (demo)',
      opd: 'Mon – Thu · 9:00 AM – 1:00 PM (demo)',
      bio: 'Dr. Elena Vasquez is a fictional neurologist focused on stroke prevention, epilepsy and headache disorders. Her demo profile highlights a careful, step-by-step approach to diagnosis and a strong focus on helping patients return to daily life.',
      expertise: ['Stroke prevention and recovery', 'Epilepsy management', 'Migraine and headache clinic', 'Dizziness assessment'],
      featured: true
    },
    {
      id: 'dr-daniel-okafor',
      name: 'Dr. Daniel Okafor',
      department: 'orthopaedics',
      specialization: 'Joint Replacement & Sports Injury',
      qualification: 'MBBS, MS (Orthopaedics), Fellowship in Arthroplasty — demo credentials',
      experience: 18,
      fee: 130,
      availability: 'Available Tomorrow (Demo)',
      image: 'assets/images/doctor-daniel-okafor.jpg',
      languages: 'English, French, Igbo (demo)',
      opd: 'Tue, Thu, Sat · 11:00 AM – 4:00 PM (demo)',
      bio: 'Dr. Daniel Okafor is a fictional orthopaedic surgeon who specialises in knee and hip replacement and sports injuries. In this demo profile he works with physiotherapists to plan recovery from surgery back to everyday movement.',
      expertise: ['Knee and hip replacement', 'Knee arthroscopy', 'Sports injury care', 'Fracture management'],
      featured: true
    },
    {
      id: 'dr-sophia-chen',
      name: 'Dr. Sophia Chen',
      department: 'general-medicine',
      specialization: 'Internal Medicine & Diabetes',
      qualification: 'MBBS, MD (Internal Medicine) — demo credentials',
      experience: 11,
      fee: 90,
      availability: 'Available Today (Demo)',
      image: 'assets/images/doctor-sophia-chen.jpg',
      languages: 'English, Mandarin (demo)',
      opd: 'Mon – Fri · 9:00 AM – 3:00 PM (demo)',
      bio: 'Dr. Sophia Chen is a fictional general physician with an interest in diabetes, blood pressure and preventive health. She is described in this demo profile as a good listener who builds practical, manageable care plans with her patients.',
      expertise: ['Diabetes care', 'Blood pressure management', 'Preventive health checks', 'Thyroid disorders'],
      featured: true
    },
    {
      id: 'dr-liam-oconnor',
      name: 'Dr. Liam O\'Connor',
      department: 'paediatrics',
      specialization: 'Paediatric Pulmonology',
      qualification: 'MBBS, MD (Paediatrics), Fellowship in Paediatric Pulmonology — demo credentials',
      experience: 12,
      fee: 110,
      availability: 'Available Today (Demo)',
      image: 'assets/images/doctor-liam-oconnor.jpg',
      languages: 'English, Irish (demo)',
      opd: 'Mon, Wed, Fri · 10:00 AM – 3:00 PM (demo)',
      bio: 'Dr. Liam O\'Connor is a fictional paediatrician who cares for children with asthma, recurring coughs, allergies and chest infections. This demo profile notes his calm manner with children and his focus on guiding parents through every step.',
      expertise: ['Childhood asthma', 'Recurrent chest infections', 'Paediatric allergy care', 'Newborn and growth checks'],
      featured: true
    },
    {
      id: 'dr-aisha-rahman',
      name: 'Dr. Aisha Rahman',
      department: 'dermatology',
      specialization: 'Clinical & Cosmetic Dermatology',
      qualification: 'MBBS, MD (Dermatology) — demo credentials',
      experience: 9,
      fee: 120,
      availability: 'Available Tomorrow (Demo)',
      image: 'assets/images/doctor-aisha-rahman.jpg',
      languages: 'English, Arabic, Urdu (demo)',
      opd: 'Tue, Thu, Sat · 10:00 AM – 2:00 PM (demo)',
      bio: 'Dr. Aisha Rahman is a fictional dermatologist who treats acne, pigmentation, eczema and hair loss. Her demo profile describes a gentle, confidential approach and a preference for simple routines that patients can follow every day.',
      expertise: ['Acne and scarring', 'Pigmentation disorders', 'Eczema and skin allergy', 'Hair and scalp health'],
      featured: true
    },
    {
      id: 'dr-grace-kim',
      name: 'Dr. Grace Kim',
      department: 'gynaecology',
      specialization: 'Obstetrics & Fertility Care',
      qualification: 'MBBS, MD (Obstetrics & Gynaecology) — demo credentials',
      experience: 15,
      fee: 140,
      availability: 'Available Today (Demo)',
      image: 'assets/images/doctor-grace-kim.jpg',
      languages: 'English, Korean (demo)',
      opd: 'Mon – Thu · 9:30 AM – 2:30 PM (demo)',
      bio: 'Dr. Grace Kim is a fictional gynaecologist providing antenatal care, routine women\'s health checks and fertility counselling. This demo profile highlights her private, respectful consultations and her focus on shared decision-making.',
      expertise: ['Antenatal care', 'Fertility counselling', 'Menstrual health', 'Menopause support'],
      featured: true
    },
    {
      id: 'dr-marcus-bennett',
      name: 'Dr. Marcus Bennett',
      department: 'ent',
      specialization: 'Rhinology & Sinus Surgery',
      qualification: 'MBBS, MS (ENT), Fellowship in Rhinology — demo credentials',
      experience: 13,
      fee: 110,
      availability: 'Available Tomorrow (Demo)',
      image: 'assets/images/doctor-marcus-bennett.jpg',
      languages: 'English (demo)',
      opd: 'Mon, Tue, Thu · 10:00 AM – 3:00 PM (demo)',
      bio: 'Dr. Marcus Bennett is a fictional ENT surgeon specialising in chronic sinus disease, nasal blockage and endoscopic sinus surgery. His demo profile notes his careful diagnostic approach and clear explanations of surgical and non-surgical options.',
      expertise: ['Endoscopic sinus surgery', 'Chronic sinusitis', 'Nasal blockage', 'Snoring assessment'],
      featured: true
    },
    {
      id: 'dr-priya-nair',
      name: 'Dr. Priya Nair',
      department: 'ophthalmology',
      specialization: 'Cataract & Retina Care',
      qualification: 'MBBS, MS (Ophthalmology), Fellowship in Retina — demo credentials',
      experience: 10,
      fee: 120,
      availability: 'Available Today (Demo)',
      image: 'assets/images/doctor-priya-nair.jpg',
      languages: 'English, Malayalam, Hindi (demo)',
      opd: 'Mon, Wed, Fri · 9:00 AM – 1:00 PM (demo)',
      bio: 'Dr. Priya Nair is a fictional ophthalmologist focused on cataract assessment, diabetic eye disease and retinal health. This demo profile describes her commitment to early detection and to helping patients understand how to protect their vision.',
      expertise: ['Cataract assessment', 'Diabetic retinopathy', 'Glaucoma screening', 'Retina clinic'],
      featured: false
    },
    {
      id: 'dr-lucas-ferreira',
      name: 'Dr. Lucas Ferreira',
      department: 'dental-care',
      specialization: 'Implantology & Restorative Dentistry',
      qualification: 'BDS, MDS (Prosthodontics) — demo credentials',
      experience: 8,
      fee: 80,
      availability: 'Available Today (Demo)',
      image: 'assets/images/doctor-lucas-ferreira.jpg',
      languages: 'English, Portuguese (demo)',
      opd: 'Tue – Sat · 10:00 AM – 4:00 PM (demo)',
      bio: 'Dr. Lucas Ferreira is a fictional dentist who provides dental implants, crowns, root canal treatment and preventive care. His demo profile focuses on comfortable treatment, clear cost estimates and long-term oral health.',
      expertise: ['Dental implants', 'Crowns and bridges', 'Root canal treatment', 'Cosmetic dentistry'],
      featured: false
    },
    {
      id: 'dr-hannah-weber',
      name: 'Dr. Hannah Weber',
      department: 'oncology',
      specialization: 'Medical Oncology',
      qualification: 'MBBS, MD (Medical Oncology) — demo credentials',
      experience: 17,
      fee: 180,
      availability: 'Available Tomorrow (Demo)',
      image: 'assets/images/doctor-hannah-weber.jpg',
      languages: 'English, German (demo)',
      opd: 'Mon – Wed · 10:00 AM – 2:00 PM (demo)',
      bio: 'Dr. Hannah Weber is a fictional medical oncologist who leads multidisciplinary treatment planning for a range of solid tumours. This demo profile highlights her compassionate communication and her focus on supportive care throughout treatment.',
      expertise: ['Breast cancer care', 'Chemotherapy planning', 'Multidisciplinary tumour board', 'Supportive oncology'],
      featured: false
    },
    {
      id: 'dr-samuel-adeyemi',
      name: 'Dr. Samuel Adeyemi',
      department: 'radiology',
      specialization: 'Diagnostic & Interventional Radiology',
      qualification: 'MBBS, MD (Radiology), Fellowship in Interventional Radiology — demo credentials',
      experience: 12,
      fee: 100,
      availability: 'Available Today (Demo)',
      image: 'assets/images/doctor-samuel-adeyemi.jpg',
      languages: 'English, Yoruba (demo)',
      opd: 'Mon – Fri · 8:30 AM – 1:30 PM (demo)',
      bio: 'Dr. Samuel Adeyemi is a fictional radiologist with expertise in cross-sectional imaging and image-guided procedures. His demo profile emphasises accurate reporting, low-dose technique and clear communication with referring doctors.',
      expertise: ['MRI and CT reporting', 'Ultrasound and Doppler', 'Image-guided procedures', 'Low-dose imaging protocols'],
      featured: false
    }
  ];

  const timeSlots = [
    { id: 'morning', label: 'Morning', icon: 'sun', slots: ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'] },
    { id: 'afternoon', label: 'Afternoon', icon: 'sun', slots: ['02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM'] },
    { id: 'evening', label: 'Evening', icon: 'moon', slots: ['05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM'] }
  ];

  const packages = [
    {
      id: 'basic-checkup',
      name: 'Basic Health Checkup',
      icon: 'clipboard',
      tagline: 'A simple yearly baseline check for everyday peace of mind.',
      price: 49,
      departmentId: 'general-medicine',
      duration: 'About 2 hours (demo)',
      bestFor: 'Adults aged 18+ who want a routine yearly health check (demo).',
      tests: ['Complete blood count (CBC)', 'Fasting blood sugar', 'Lipid profile', 'Urine routine analysis', 'BMI, height, weight and blood pressure', 'General physician consultation'],
      prep: 'Fast for 8–10 hours before the sample collection. Small sips of water are fine. This is sample guidance only.'
    },
    {
      id: 'full-body-checkup',
      name: 'Full Body Checkup',
      icon: 'stethoscope',
      tagline: 'A wide look at your heart, liver, kidneys, thyroid and sugar levels.',
      price: 129,
      departmentId: 'general-medicine',
      duration: 'About 4 hours (demo)',
      bestFor: 'Adults who want a broad preventive check-up once a year (demo).',
      featured: true,
      tests: ['Complete blood count (CBC)', 'HbA1c and fasting blood sugar', 'Lipid profile', 'Liver function tests', 'Kidney function tests', 'Thyroid profile (TSH)', 'Urine routine analysis', 'Chest X-ray', 'ECG (12-lead)', 'Abdominal ultrasound', 'General physician consultation'],
      prep: 'Fast for 10–12 hours. Wear loose, comfortable clothing without metal accessories. This is sample guidance only.'
    },
    {
      id: 'heart-health',
      name: 'Heart Health Package',
      icon: 'heart',
      tagline: 'Focused screening for heart risk, rhythm and pumping function.',
      price: 99,
      departmentId: 'cardiology',
      duration: 'About 3 hours (demo)',
      bestFor: 'Adults with a family history of heart disease or lifestyle risk factors (demo).',
      tests: ['ECG (12-lead)', '2D echocardiography', 'Lipid profile', 'Fasting blood sugar', 'hs-CRP (inflammation marker)', 'Blood pressure profile', 'Cardiology consultation'],
      prep: 'Avoid caffeine and smoking for 12 hours before the test. Bring a list of your current medicines. This is sample guidance only.'
    },
    {
      id: 'womens-wellness',
      name: "Women's Wellness Package",
      icon: 'flower',
      tagline: "A thoughtful check-up covering hormones, iron and women's health.",
      price: 109,
      departmentId: 'gynaecology',
      duration: 'About 3 hours (demo)',
      bestFor: 'Women aged 25+ looking for a routine preventive check-up (demo).',
      tests: ['Complete blood count (CBC)', 'Thyroid profile (TSH)', 'Iron studies and ferritin', 'Vitamin D', 'Calcium', 'Pap smear (as advised)', 'Clinical breast examination', 'Gynaecology consultation'],
      prep: 'Schedule the visit outside your menstrual period. Note that screening tests are sample content and are not medical advice.'
    },
    {
      id: 'senior-citizen',
      name: 'Senior Citizen Package',
      icon: 'users',
      tagline: 'A gentle, wider check-up designed for adults aged 60 and above.',
      price: 149,
      departmentId: 'general-medicine',
      duration: 'About 4 hours (demo)',
      bestFor: 'Adults aged 60+ who want a regular check of heart, bone and metabolic health (demo).',
      tests: ['Complete blood count (CBC)', 'HbA1c and fasting blood sugar', 'Lipid profile', 'Liver function tests', 'Kidney function tests', 'Thyroid profile (TSH)', 'Vitamin D and vitamin B12', 'ECG (12-lead)', 'Chest X-ray', 'Bone density screening', 'General physician consultation'],
      prep: 'Fast for 10–12 hours. Bring a list of current medicines and a family member if you need help getting around. This is sample guidance only.'
    }
  ];

  const facilities = [
    { id: 'operation-theatres', name: 'Advanced Operation Theatres', icon: 'activity', desc: 'Modular, sterile theatres with laminar airflow, modern anaesthesia and imaging support for planned and emergency surgery (demo).' },
    { id: 'icu', name: 'ICU and Critical Care', icon: 'shield', desc: 'A monitored intensive care unit with dedicated beds, isolation rooms and round-the-clock critical care teams (demo).' },
    { id: 'diagnostic-lab', name: 'Diagnostic Laboratory', icon: 'flask', desc: 'An in-house laboratory for routine blood work, biochemistry, microbiology and urgent tests with fast sample turnaround (demo).' },
    { id: 'mri-ct', name: 'MRI and CT Scan', icon: 'scan', desc: 'Modern cross-sectional imaging with low-dose protocols, skilled radiographers and clear, timely reports (demo).' },
    { id: 'pharmacy', name: 'Pharmacy', icon: 'pill', desc: 'An on-site pharmacy for inpatient medicines, discharge prescriptions and clear guidance on how to take them (demo).' },
    { id: 'ambulance', name: 'Ambulance Services', icon: 'ambulance', desc: 'Emergency road transport with trained crews and basic life-support equipment. Placeholder dispatch number only (demo).' },
    { id: 'inpatient-rooms', name: 'Inpatient Rooms', icon: 'bed', desc: 'Private, deluxe and shared rooms with a companion bed, nurse call system, meals and visitor-friendly visiting hours (demo).' },
    { id: 'emergency-services', name: '24/7 Emergency Services', icon: 'siren', desc: 'A round-the-clock emergency department for injuries, chest pain, breathlessness, stroke symptoms and other urgent needs (demo).' }
  ];

  const quickInfo = [
    { icon: 'siren', title: '24/7 Emergency Care', text: 'Emergency doctors and nurses are available every day, at every hour (demo).' },
    { icon: 'stethoscope', title: 'Expert Medical Specialists', text: 'A multidisciplinary team across 12 focused departments (demo).' },
    { icon: 'scan', title: 'Advanced Diagnostic Facilities', text: 'Laboratory, digital imaging and cardiac diagnostics under one roof (demo).' },
    { icon: 'heart', title: 'Patient-Centered Healthcare', text: 'Clear communication, shared decisions and respectful, private care (demo).' }
  ];

  const services = [
    {
      id: 'online-booking', name: 'Online Appointment Booking', icon: 'calendar',
      summary: 'Choose a department and doctor, select a convenient date and time, and get a demo appointment ID in seconds.',
      points: ['Open 24/7 for demo bookings', 'Instant demo appointment ID', 'Saved only in this browser'],
      action: { label: 'Book online', type: 'book' }
    },
    {
      id: 'checkup-packages', name: 'Health Checkup Packages', icon: 'clipboard',
      summary: 'Preventive check-up bundles for individuals, couples and seniors, with sample tests and sample prices.',
      points: ['Basic to full body check-ups', 'Heart and women\'s wellness plans', 'Senior-friendly packages'],
      action: { label: 'See packages', href: '#packages' }
    },
    {
      id: 'laboratory', name: 'Laboratory Services', icon: 'flask',
      summary: 'An in-house diagnostic lab for routine blood work, biochemistry, urine tests and preventive health panels (demo).',
      points: ['Routine and urgent samples (demo)', 'Digital reports', 'Checkup panels under one roof'],
      action: { label: 'Book a basic checkup', type: 'book', packageId: 'basic-checkup' }
    },
    {
      id: 'pharmacy', name: 'Pharmacy Information', icon: 'pill',
      summary: 'Our on-site pharmacy supports inpatients and discharge prescriptions with clear medicine counselling (demo).',
      points: ['Inpatient medicine supply (demo)', 'Discharge prescription support', 'Medicine guidance from pharmacists'],
      action: { label: 'Call pharmacy (demo)', href: 'tel:+15550102400' }
    },
    {
      id: 'ambulance', name: 'Ambulance Information', icon: 'ambulance',
      summary: 'Emergency road transport with trained crews and basic life-support equipment. The number below is a placeholder (demo).',
      points: ['24/7 ambulance dispatch (demo)', 'Trained emergency crews', 'Placeholder number only'],
      action: { label: 'Call ambulance (demo)', href: 'tel:+15550109112' }
    },
    {
      id: 'admission', name: 'Patient Admission Information', icon: 'bed',
      summary: 'Planned and emergency admissions are supported by a dedicated admissions desk. Bring the checklist below (demo).',
      points: ['Photo ID and insurance details (demo)', 'Admission consent and estimate', 'Room preference and companion bed'],
      action: { label: 'Ask about admission', href: 'contact.html?subject=admission#contact-form' }
    },
    {
      id: 'insurance-billing', name: 'Insurance and Billing Information', icon: 'card',
      summary: 'Our billing desk explains estimates, itemised bills and insurance paperwork before treatment begins (demo).',
      points: ['Written cost estimates (demo)', 'Insurance document checklist', 'Cashless and reimbursement guidance (demo)'],
      action: { label: 'Ask about billing', href: 'contact.html?subject=billing#contact-form' }
    }
  ];

  const testimonials = [
    { id: 't1', name: 'Emily Carter', role: 'Cardiology patient (fictional)', rating: 5, text: 'From my first consultation to my follow-up, every step was explained in plain words. The team never made me feel rushed, and the appointment reminder was a helpful touch.' },
    { id: 't2', name: 'Daniel Brooks', role: 'Orthopaedics patient (fictional)', rating: 5, text: 'I was nervous about knee surgery. The doctor walked me through the plan and what recovery would look like. The physiotherapy team was patient and encouraging throughout.' },
    { id: 't3', name: 'Maria Santos', role: 'Paediatrics parent (fictional)', rating: 4, text: 'The paediatric team was wonderful with my son. They listened to my concerns, checked him gently and gave me clear instructions for home care. The waiting area was calm and clean.' },
    { id: 't4', name: 'James Whitfield', role: 'General Medicine patient (fictional)', rating: 5, text: 'I came in for a routine health check and left with a much better understanding of my blood pressure. The report was easy to read and the follow-up advice felt practical.' },
    { id: 't5', name: 'Aisha Khan', role: 'Gynaecology patient (fictional)', rating: 5, text: 'The consultation was private and respectful. All my questions were answered without judgement, and the front desk helped me find a convenient appointment time.' },
    { id: 't6', name: 'Robert Miles', role: 'Ophthalmology patient (fictional)', rating: 4, text: 'My cataract assessment was thorough and well organised. Staff explained each test before starting, and I received a written summary to take home the same day.' }
  ];

  const hospital = {
    name: 'Medicare Hospital',
    shortName: 'Medicare',
    tagline: 'Compassionate care. Better health.',
    phone: '+1 (555) 010-2400',
    emergency: '+1 (555) 010-9111',
    ambulance: '+1 (555) 010-9112',
    email: 'care@medicare-demo.example',
    appointmentsEmail: 'appointments@medicare-demo.example',
    address: '123 Wellness Avenue, Health City, HC 00000 (demo address)',
    opdHours: 'Mon–Sat, 8:00 AM – 8:00 PM (demo)',
    emergencyHours: 'Every day, 24 hours (demo)',
    pharmacyHours: 'Mon–Sat, 8:00 AM – 9:00 PM (demo)',
    ambulanceHours: 'Every day, 24 hours (demo)',
    labHours: 'Mon–Sat, 7:00 AM – 7:00 PM (demo)'
  };

  window.MedicareData = {
    hospital: hospital,
    departments: departments,
    doctors: doctors,
    timeSlots: timeSlots,
    packages: packages,
    facilities: facilities,
    quickInfo: quickInfo,
    services: services,
    testimonials: testimonials
  };
})();
