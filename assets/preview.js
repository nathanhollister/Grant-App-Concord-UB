'use strict';
const sourceTitles = {
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2023&District%20Name=Greenbrier": "WVHEPC · Greenbrier County school rates, class of 2023 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2024&District%20Name=Greenbrier": "WVHEPC · Greenbrier County school rates, class of 2024 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2025&District%20Name=Greenbrier": "WVHEPC · Greenbrier County school rates, class of 2025 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2023&District%20Name=Mcdowell": "WVHEPC · McDowell County school rates, class of 2023 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2024&District%20Name=Mcdowell": "WVHEPC · McDowell County school rates, class of 2024 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2025&District%20Name=Mcdowell": "WVHEPC · McDowell County school rates, class of 2025 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2023&District%20Name=Mercer": "WVHEPC · Mercer County school rates, class of 2023 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2024&District%20Name=Mercer": "WVHEPC · Mercer County school rates, class of 2024 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2025&District%20Name=Mercer": "WVHEPC · Mercer County school rates, class of 2025 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2023&District%20Name=Monroe": "WVHEPC · Monroe County school rates, class of 2023 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2024&District%20Name=Monroe": "WVHEPC · Monroe County school rates, class of 2024 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2025&District%20Name=Monroe": "WVHEPC · Monroe County school rates, class of 2025 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2023&District%20Name=Summers": "WVHEPC · Summers County school rates, class of 2023 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2024&District%20Name=Summers": "WVHEPC · Summers County school rates, class of 2024 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2025&District%20Name=Summers": "WVHEPC · Summers County school rates, class of 2025 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2023&District%20Name=Greenbrier,Mcdowell,Mercer,Monroe,Summers": "WVHEPC · Five Concord counties, class of 2023 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2024&District%20Name=Greenbrier,Mcdowell,Mercer,Monroe,Summers": "WVHEPC · Five Concord counties, class of 2024 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2025&District%20Name=Greenbrier,Mcdowell,Mercer,Monroe,Summers": "WVHEPC · Five Concord counties, class of 2025 (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Methodology.pdf?:showVizHome=no": "WVHEPC · College-going methodology (PDF)",
  "https://nathanhollister.github.io/Grant-App-Concord-UB/data/college-going/greenbrier-east.pdf": "Greenbrier East · 2023–25 college-going summary (PDF)",
  "https://nathanhollister.github.io/Grant-App-Concord-UB/data/college-going/greenbrier-west.pdf": "Greenbrier West · 2023–25 college-going summary (PDF)",
  "https://nathanhollister.github.io/Grant-App-Concord-UB/data/college-going/mount-view.pdf": "Mount View · 2023–25 college-going summary (PDF)",
  "https://nathanhollister.github.io/Grant-App-Concord-UB/data/college-going/river-view.pdf": "River View · 2023–25 college-going summary (PDF)",
  "https://nathanhollister.github.io/Grant-App-Concord-UB/data/college-going/bluefield.pdf": "Bluefield · 2023–25 college-going summary (PDF)",
  "https://nathanhollister.github.io/Grant-App-Concord-UB/data/college-going/montcalm.pdf": "Montcalm · 2023–25 college-going summary (PDF)",
  "https://nathanhollister.github.io/Grant-App-Concord-UB/data/college-going/pikeview.pdf": "PikeView · 2023–25 college-going summary (PDF)",
  "https://nathanhollister.github.io/Grant-App-Concord-UB/data/college-going/princeton-senior.pdf": "Princeton Senior · 2023–25 college-going summary (PDF)",
  "https://nathanhollister.github.io/Grant-App-Concord-UB/data/college-going/james-monroe.pdf": "James Monroe · 2023–25 college-going summary (PDF)",
  "https://nathanhollister.github.io/Grant-App-Concord-UB/data/college-going/summers-county-comprehensive.pdf": "Summers County Comprehensive · 2023–25 college-going summary (PDF)",
  "https://www.boe.merc.k12.wv.us/o/bhs/page/counselor-s-corner": "Bluefield High · Counselor’s Corner",
  "https://www.boe.merc.k12.wv.us/o/phs/page/guidance": "PikeView High · guidance resources",
  "https://www.boe.merc.k12.wv.us/o/princetonsh/page/counseling-office": "Princeton Senior · counseling office",
  "https://wveis.k12.wv.us/essa/data/2026/essa_data_a.csv": "WVDE · 2025–26 attendance (CSV)",
  "https://wveis.k12.wv.us/essa/data/2025/essa_data_a.csv": "WVDE · 2024–25 attendance (CSV)",
  "https://wveis.k12.wv.us/essa/dashboard.html": "WVDE · Balanced Scorecard",
  "https://wvde.us/media/9181/fte-counselors-26accxlsx": "WVDE · 2025–26 counselors and ratios (XLSX)",
  "https://wvde.us/about-us/finance/school-finance/school-finance-data/2025-2026": "WVDE · 2025–26 school finance tables",
  "https://eddataexpress.ed.gov/sites/default/files/2024-11/SY2223%20Chronic%20Absenteeism%20EDE%20110724.zip": "ED Data Express · 2022–23 chronic absence (ZIP)",
  "https://eddataexpress.ed.gov/resources/reports-and-files/chronic-absenteeism-data": "ED Data Express · chronic absence files",
  "https://hdpulse.nimhd.nih.gov/data-portal/social/table?demo=00010&demo_options=income_3&function=getTable&path=social&race=00&race_options=race_9_old_DNA_APM&sex=0&sex_options=sexboth_1&socialtopic=030&socialtopic_options=social_6&statefips=54&statefips_options=area_states": "NIH HDPulse · median family income",
  "https://hdpulse.nimhd.nih.gov/data-portal/_social/poverty/table?demo=00007&statefips=54": "NIH HDPulse · family poverty",
  "https://hdpulse.nimhd.nih.gov/data-portal/_social/income/table?demo=00011&statefips=54": "NIH HDPulse · median household income",
  "https://www.census.gov/quickfacts/greenbriercountywestvirginia": "Census QuickFacts · local demographics",
  "https://data.census.gov/table/ACSDT5Y2024.B19113?g=040XX00US54_050XX00US54025,54047,54055,54063,54089": "Census ACS B19113 · median family income",
  "https://www.census.gov/quickfacts/mcdowellcountywestvirginia": "Census QuickFacts · local demographics",
  "https://www.census.gov/quickfacts/mercercountywestvirginia": "Census QuickFacts · local demographics",
  "https://www.census.gov/quickfacts/monroecountywestvirginia": "Census QuickFacts · local demographics",
  "https://www.census.gov/quickfacts/summerscountywestvirginia": "Census QuickFacts · local demographics",
  "https://www.census.gov/quickfacts/wv": "Census QuickFacts · local demographics",
  "https://www.census.gov/quickfacts/fact/table/US/SBO020222": "Census QuickFacts · local demographics",
  "https://www.ed.gov/media/document/ubfinal2025-113011.pdf#page=31": "U.S. Education Department · FY 2025 UB awards (PDF), p. 31",
  "https://www.usaspending.gov/award/ASST_NON_P047A220586_091/": "USAspending · Concord award P047A220586",
  "https://www.highergov.com/awardee/concord-university-10524174/": "HigherGov · Concord project descriptions",
  "https://www.usaspending.gov/award/ASST_NON_P047A220587_091/": "USAspending · Concord award P047A220587",
  "https://www.wvhepc.edu/wp-content/uploads/2024/09/College_Going_Rate_Booklet_2024.pdf#page=47": "WVHEPC · 2019–23 college-going booklet (PDF), p. 47",
  "https://www.wvhepc.edu/wp-content/uploads/2024/09/College_Going_Rate_Booklet_2024.pdf#page=49": "WVHEPC · 2019–23 college-going booklet (PDF), p. 49",
  "https://www.wvhepc.edu/wp-content/uploads/2024/09/College_Going_Rate_Booklet_2024.pdf#page=121": "WVHEPC · 2019–23 college-going booklet (PDF), p. 121",
  "https://www.wvhepc.edu/wp-content/uploads/2024/09/College_Going_Rate_Booklet_2024.pdf#page=123": "WVHEPC · 2019–23 college-going booklet (PDF), p. 123",
  "https://www.wvhepc.edu/wp-content/uploads/2024/09/College_Going_Rate_Booklet_2024.pdf#page=125": "WVHEPC · 2019–23 college-going booklet (PDF), p. 125",
  "https://www.wvhepc.edu/wp-content/uploads/2024/09/College_Going_Rate_Booklet_2024.pdf#page=127": "WVHEPC · 2019–23 college-going booklet (PDF), p. 127",
  "https://www.wvhepc.edu/wp-content/uploads/2024/09/College_Going_Rate_Booklet_2024.pdf#page=129": "WVHEPC · 2019–23 college-going booklet (PDF), p. 129",
  "https://www.wvhepc.edu/wp-content/uploads/2024/09/College_Going_Rate_Booklet_2024.pdf#page=131": "WVHEPC · 2019–23 college-going booklet (PDF), p. 131",
  "https://www.wvhepc.edu/wp-content/uploads/2024/09/College_Going_Rate_Booklet_2024.pdf#page=147": "WVHEPC · 2019–23 college-going booklet (PDF), p. 147",
  "https://www.wvhepc.edu/wp-content/uploads/2024/09/College_Going_Rate_Booklet_2024.pdf#page=189": "WVHEPC · 2019–23 college-going booklet (PDF), p. 189",
  "https://www.wvhepc.edu/resources/data-and-publication-center/cgr/": "WVHEPC · College-Going Rate Explorer",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2023": "WVHEPC · 2023 statewide college-going snapshot (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2024": "WVHEPC · 2024 statewide college-going snapshot (PDF)",
  "https://public.tableau.com/views/College-GoingRateofWVPublicHighSchoolGraduates/Snapshot.pdf?:showVizHome=no&Grad%20Year%20%28copy%29=2025": "WVHEPC · 2025 statewide college-going snapshot (PDF)",
  "https://www2.census.gov/programs-surveys/saipe/datasets/2025/2025-school-districts/sd25-wv.txt": "Census SAIPE · 2025 WV district poverty (TXT)",
  "https://zoomwv.k12.wv.us/Dashboard/dashboard/2145": "WVDE ZoomWV · annual dropout summary",
  "https://zoomwv.k12.wv.us/Dashboard/dashboard/2111": "WVDE ZoomWV · graduation summary",
  "https://wvde.us/media/9450/fte-counselors-25pdf#page=1": "WVDE · 2024–25 counselor staffing and ratios (PDF), p. 1",
  "https://wvde.us/media/9450/fte-counselors-25pdf#page=2": "WVDE · 2024–25 counselor staffing and ratios (PDF), p. 2",
  "https://files.simpler.grants.gov/opportunities/a435c009-780a-4097-b2f3-e46127926b5a/attachments/a4944717-a5ee-4995-b90a-9ba58f7e2164/For_Publication_-_FY_2027_Upward_Bound_Application_Notice_and_Instructions.pdf#page=15": "U.S. Education Department · FY 2027 Upward Bound notice (PDF), p. 15",
  "https://files.simpler.grants.gov/opportunities/a435c009-780a-4097-b2f3-e46127926b5a/attachments/28c96b6c-d59f-405e-b65b-6ba993a7601d/2027_Upward_Bound_Program_Profile_Form.pdf#page=2": "U.S. Education Department · 2027 UB program profile (PDF), p. 2",
  "https://files.simpler.grants.gov/opportunities/a435c009-780a-4097-b2f3-e46127926b5a/attachments/28c96b6c-d59f-405e-b65b-6ba993a7601d/2027_Upward_Bound_Program_Profile_Form.pdf#page=3": "U.S. Education Department · 2027 UB program profile (PDF), p. 3",
  "https://www2.census.gov/programs-surveys/saipe/datasets/2024/2024-school-districts/sd24-wv.txt": "Census SAIPE · 2024 WV district poverty (TXT)",
  "https://static.k12.wv.us/zoomwv/data/SY26_Enrollment-and-SchoolComposition_Final.xlsx": "WVDE · 2025–26 enrollment and school composition (XLSX)",
  "https://static.k12.wv.us/zoomwv/data/SY25_GraduationRates_Final.xlsx": "WVDE · 2025 four-year graduation rates (XLSX)",
  "https://civilrightsdata.ed.gov/assets/ocr/docs/2023-24-crdc-data.zip": "Federal CRDC · 2023–24 public data (ZIP)",
  "https://nces.ed.gov/ccd/schoolsearch/school_detail.asp?ID=540039000230": "NCES · Greenbrier East · 540039000230",
  "https://zoomwv.k12.wv.us/Dashboard/dashboard/2056": "WVDE ZoomWV · headcount enrollment",
  "https://gehs.greenbriercountyschools.org/page/main-department-page": "Greenbrier East · counseling department",
  "https://nces.ed.gov/ccd/schoolsearch/school_detail.asp?ID=540039000232": "NCES · Greenbrier West · 540039000232",
  "https://gwhs.greenbriercountyschools.org/staff": "Greenbrier West · staff directory, p. 1",
  "https://gwhs.greenbriercountyschools.org/staff?page_no=2": "Greenbrier West · staff directory, p. 2",
  "https://nces.ed.gov/ccd/schoolsearch/school_detail.asp?ID=540081001246": "NCES · Mount View · 540081001246",
  "https://files-backend.assets.thrillshare.com/documents/asset/uploaded_file/3156/Mcs/e458398e-e89e-436c-a592-fbd49f57b9a7/Course-of-Study-Documents-26-27.pdf?disposition=inline#page=17": "McDowell County Schools · 2026–27 course guide (PDF), p. 17",
  "https://nces.ed.gov/ccd/schoolsearch/school_detail.asp?ID=540081001477": "NCES · River View · 540081001477",
  "https://www.boe.mcdo.k12.wv.us/o/rvhs": "River View · school office",
  "https://nces.ed.gov/ccd/schoolsearch/school_detail.asp?ID=540084000674": "NCES · Bluefield · 540084000674",
  "https://www.boe.merc.k12.wv.us/o/bhs/staff": "Bluefield High · staff directory",
  "https://nces.ed.gov/ccd/schoolsearch/school_detail.asp?ID=540084000697": "NCES · Montcalm · 540084000697",
  "https://www.boe.merc.k12.wv.us/o/mhs/staff/?page_no=1": "Montcalm · staff directory",
  "https://nces.ed.gov/ccd/schoolsearch/school_detail.asp?ID=540084000741": "NCES · PikeView · 540084000741",
  "https://nces.ed.gov/ccd/schoolsearch/school_detail.asp?DistrictID=5400840&ID=540084000701&SchoolPageNum=2&Search=1": "NCES · Princeton Senior · 540084000701",
  "https://nces.ed.gov/ccd/schoolsearch/school_detail.asp?ID=540096000768": "NCES · James Monroe · 540096000768",
  "https://boe.monroe.k12.wv.us/o/jms/staff/": "James Monroe · staff directory",
  "https://files-backend.assets.thrillshare.com/documents/asset/uploaded_file/2987/Mcs/f0cfc58e-db07-4357-9049-cdc215f8fa41/Title-III-Contact-Information.pdf?disposition=inline#page=2": "Monroe County Schools · Title III contacts (PDF), p. 2",
  "https://nces.ed.gov/ccd/schoolsearch/school_detail.asp?DistrictID=5401350&ID=540135001603&Search=1": "NCES · Summers County Comprehensive · 540135001603",
  "https://www.scswv.us/o/scchs/staff?page_no=2": "Summers County Comprehensive · staff directory, p. 2",
  "https://www.concord.edu/student-life/trio/upward-bound": "Concord University · Upward Bound program",
  "https://wvtrio.org/wv-trio-programs/": "WV TRIO · program directory",
  "https://www.concord.edu/wp-content/uploads/CUBbrochure2425.pdf#page=2": "Concord University · UB brochure (PDF), p. 2",
  "https://www.ed.gov/media/document/fy-2024-ub-awards-109467.pdf#page=21": "U.S. Education Department · FY 2024 UB awards (PDF), p. 21",
  "https://simpler.grants.gov/opportunity/a435c009-780a-4097-b2f3-e46127926b5a": "Simpler.Grants.gov · FY 2027 regular UB opportunity",
  "https://files.simpler.grants.gov/opportunities/a435c009-780a-4097-b2f3-e46127926b5a/attachments/a4944717-a5ee-4995-b90a-9ba58f7e2164/For_Publication_-_FY_2027_Upward_Bound_Application_Notice_and_Instructions.pdf#page=5": "U.S. Education Department · FY 2027 Upward Bound notice (PDF), p. 5",
  "https://files.simpler.grants.gov/opportunities/a435c009-780a-4097-b2f3-e46127926b5a/attachments/a4944717-a5ee-4995-b90a-9ba58f7e2164/For_Publication_-_FY_2027_Upward_Bound_Application_Notice_and_Instructions.pdf#page=20": "U.S. Education Department · FY 2027 Upward Bound notice (PDF), p. 20",
  "https://files.simpler.grants.gov/opportunities/a435c009-780a-4097-b2f3-e46127926b5a/attachments/a4944717-a5ee-4995-b90a-9ba58f7e2164/For_Publication_-_FY_2027_Upward_Bound_Application_Notice_and_Instructions.pdf#page=25": "U.S. Education Department · FY 2027 Upward Bound notice (PDF), p. 25",
  "https://files.simpler.grants.gov/opportunities/a435c009-780a-4097-b2f3-e46127926b5a/attachments/28c96b6c-d59f-405e-b65b-6ba993a7601d/2027_Upward_Bound_Program_Profile_Form.pdf#page=1": "U.S. Education Department · 2027 UB program profile (PDF), p. 1",
  "https://www.census.gov/data/datasets/2024/demo/saipe/2024-school-districts.html": "Census SAIPE · district estimates and methodology",
  "https://data.census.gov/table/ACSST5Y2024.S1702?g=040XX00US54_050XX00US54025,54047,54055,54063,54089": "Census ACS S1702 · family poverty",
  "https://data.census.gov/table/ACSST5Y2024.S1901?g=040XX00US54_050XX00US54025,54047,54055,54063,54089": "Census Bureau · population and geography",
  "https://fred.stlouisfed.org/release/tables?eid=397857&rid=330": "FRED · ACS high school attainment, age 25+",
  "https://fred.stlouisfed.org/release/tables?eid=394536&rid=330": "FRED · ACS bachelor’s attainment, age 25+",
  "https://wvde.us/data-school-improvement/education-data/how-make-zoomwv-data-requests": "WVDE · request ZoomWV data",
  "https://zoomwv.k12.wv.us/Dashboard/dashboard/28230": "WVDE ZoomWV · end-of-year enrollment",
  "https://www.wvhepc.edu/wp-content/uploads/2024/09/College_Going_Rate_Booklet_2024.pdf": "WVHEPC · 2019–23 college-going booklet (PDF)",
  "https://www.wvhepc.edu/wp-content/uploads/2025/12/HEPC_EnrollmentReport_2025.pdf#page=5": "WVHEPC · fall 2025 enrollment report (PDF), p. 5",
  "https://www.schoolcounselor.org/About-School-Counseling/School-Counselor-Roles-Ratios": "ASCA · recommended counselor ratio",
  "https://civilrightsdata.ed.gov/": "U.S. Education Department · Civil Rights Data Collection",
  "https://wvde.us/data-school-improvement/accountability/west-virginia-accountability-system": "WVDE · accountability and Balanced Scorecard",
  "https://trio.ed.gov/Home/UBDocs": "Federal TRIO · Upward Bound APR documentation",
  "https://www.ed.gov/grants-and-programs/grants-higher-education/federal-trio-programs/upward-bound-program-84047a": "U.S. Education Department · Regular Upward Bound",
  "https://www.ecfr.gov/current/title-34/subtitle-B/chapter-VI/part-645": "eCFR · 34 CFR Part 645, Upward Bound",
  "https://www.ed.gov/grants-and-programs/grants-higher-education/federal-trio-programs/upward-bound-program/frequently-asked-questions-upward-bound-program-84047a": "U.S. Education Department · Upward Bound FAQs",
  "https://www.concord.edu/wp-content/uploads/CU26139_Brand-Guideline-Document-R3.pdf": "Concord University · brand guidelines (PDF)"
};
// Keep each local fallback and its original provider identifiable in the CSV preview.
function describeSource(anchor, raw, heading, subject) {
  const url = new URL(raw);
  const address = raw.split('#')[0];
  const label = sourceTitles[raw] || sourceTitles[address] || url.hostname.replace(/^www\./, '') + ' · ' + heading;
  const place = anchor.getAttribute('href') || '';
  const local = place.startsWith('source-access.html') || place.startsWith('census.html') || url.pathname.endsWith('source-access.html');
  const text = label + (local ? ' (local)' : '');
  anchor.textContent = text + (anchor.target === '_blank' ? ' ↗' : '');
  anchor.title = (local ? 'Local record with original citation · ' : '') + label;
  const context = [text, heading, subject].filter(t => t && !/^https?:/.test(t));
  anchor.setAttribute('aria-label', Array.from(new Set(context)).join(' · '));
}


// Keep the original citation in each download and offer the local record in the preview.
const accessLinks = {
  "boe.monroe.k12.wv.us/o/jms/staff/": "source-access.html#staff-540096000768",
  "gwhs.greenbriercountyschools.org/staff": "source-access.html#staff-540039000232",
  "gwhs.greenbriercountyschools.org/staff?page_no=2": "source-access.html#staff-540039000232",
  "wvtrio.org/wv-trio-programs/": "source-access.html#schools",
  "www.boe.merc.k12.wv.us/o/bhs/staff": "source-access.html#staff-540084000674",
  "www.boe.merc.k12.wv.us/o/mhs/staff/?page_no=1": "source-access.html#staff-540084000697",
  "www.ed.gov/grants-and-programs/grants-higher-education/federal-trio-programs/upward-bound-program-84047a": "source-access.html#ref-160",
  "www.ed.gov/grants-and-programs/grants-higher-education/federal-trio-programs/upward-bound-program/frequently-asked-questions-upward-bound-program-84047a": "source-access.html#ref-161",
  "www.ed.gov/media/document/fy-2024-ub-awards-109467.pdf": "source-access.html#awards",
  "www.ed.gov/media/document/ubfinal2025-113011.pdf": "source-access.html#awards",
  "www.scswv.us/o/scchs/staff?page_no=2": "source-access.html#staff-540135001603"
};
function sourceAccess(url) {
  const key = url.host + url.pathname + url.search;
  return accessLinks[key + url.hash] || accessLinks[key] || '';
}


// Preserve commas, doubled quotes, line breaks and empty cells, including trailing ones.
function parseCSV(text) {
  const rows = [];
  let current = [], value = '', quoted = false;
  text = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (quoted && text[i + 1] === '"') {
        value += '"';
        i++;
      } else quoted = !quoted;
    } else if (!quoted && c === ',') {
      current.push(value);
      value = '';
    } else if (!quoted && (c === '\r' || c === '\n')) {
      if (current.length || value) rows.push([...current, value]);
      current = [];
      value = '';
      if (c === '\r' && text[i + 1] === '\n') i++;
    } else value += c;
  }
  if (current.length || value) rows.push([...current, value]);
  if (quoted || rows.length < 2 || rows.some(row => row.length !== rows[0].length)) {
    throw new Error('The CSV structure is incomplete.');
  }
  return rows;
}

// The downloaded CSV preserves the original citation. Only the preview uses local tables.
function censusReference(url) {
  if (!/(^|\.)census\.gov$/i.test(url.hostname)) return null;
  const path = url.pathname.toLowerCase();
  if (path.includes('/saipe/')) return ['districts', 'District poverty'];
  if (path.includes('/quickfacts/')) {
    const place = path.split('/').find(part => /^(us|wv|[a-z]+countywestvirginia)$/.test(part));
    if (!place) return ['households', 'Household data'];
    const area = place === 'wv' ? 'west-virginia' : place === 'us' ? 'united-states' :
      place.replace(/countywestvirginia$/, '');
    return ['households-' + area, 'Household data'];
  }
  if (path.includes('.s1501')) return ['education', 'Adult education'];
  if (path.includes('.s1702')) return ['family', 'Family poverty'];
  if (path.includes('.b19113') || path.includes('.s1901')) return ['family', 'Family income'];
  return ['main', 'Census tables'];
}

function makeTable(title, headings, rows) {
  const table = document.createElement('table');
  const caption = table.createCaption();
  caption.className = 'sr-only';
  caption.textContent = title;
  const head = table.createTHead().insertRow();
  const body = table.createTBody();
  headings.forEach((label, i) => {
    const th = document.createElement('th');
    th.scope = 'col';
    th.textContent = label;
    if (i > 0 && (label.length > 35 || rows.some(r => r[i].length > 55 && !r[i].startsWith('https://')))) {
      th.className = 'long';
    }
    head.append(th);
  });
  for (const values of rows) {
    const tr = body.insertRow();
    values.forEach((value, i) => {
      const cell = document.createElement(i ? 'td' : 'th');
      if (!i) cell.scope = 'row';
      if (/^https:\/\/[^\s]+$/i.test(value)) {
        const url = new URL(value);
        const link = document.createElement('a');
        const topic = censusReference(url);
        link.href = topic ? 'census.html#' + topic[0] : url.href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-describedby', 'new-tab-note');
        link.textContent = topic ? topic[1] + ' ↗' : url.hostname.replace(/^www\./, '');
        link.title = topic ? 'View local Census table and original citation' : value;
        const alternate = sourceAccess(url);
          if (alternate) {
            link.href = alternate;
            link.textContent = 'Local record ↗';
            link.title = 'View the local entry and original source';
            link.setAttribute('aria-label', 'Local record and source for ' + headings[i] + ' (' + url.hostname + ')');
          }
          describeSource(link,value,headings[i],values[0]);
          cell.append(link);
      } else {
        cell.textContent = value;
        if (/^-?\d+(\.\d+)?$/.test(value)) cell.className = 'num';
      }
      tr.append(cell);
    });
  }
  return table;
}

// Only the published dropdown values can be loaded from the local data directory.
const select = document.getElementById('file');
const controls = document.getElementById('preview-controls');
const info = document.getElementById('file-info');
const view = document.getElementById('preview');
const save = document.getElementById('save-file');
const fallback = document.getElementById('all-files');
const valid = new Map(Array.from(select.options, opt => [opt.value, opt.textContent]));
let loadVersion = 0;

async function showFile() {
  const file = select.value;
  if (!valid.has(file)) return;
  const name = valid.get(file), version = ++loadVersion;
  document.title = name + ' | Concord UB Grant Research';
  document.getElementById('table-title').textContent = name;
  save.href = 'data/' + file;
  save.download = file;
  save.textContent = 'Download ' + name.split(' (')[0] + ' (CSV)';
  fallback.hidden = true;
  view.hidden = true;
  view.replaceChildren();
  info.textContent = 'Loading ' + file + '…';
  try {
    const response = await fetch('data/' + file + '?v=20270101-reports');
    if (!response.ok) throw new Error('File unavailable');
    const [head, ...rows] = parseCSV(await response.text());
    if (version !== loadVersion) return;
    view.replaceChildren(makeTable(name, head, rows));
    view.scrollTop = view.scrollLeft = 0;
    view.hidden = false;
    info.textContent = file + ' · ' + rows.length + ' rows · ' + head.length + ' columns. Scroll across to see all columns.';
  } catch {
    if (version !== loadVersion) return;
    info.textContent = 'The preview could not load. Use Download CSV to open the file in Excel.';
    fallback.hidden = false;
  }
}
function selectFromURL() {
  const initial = new URLSearchParams(location.search).get('file');
  select.value = valid.has(initial) ? initial : select.options[0].value;
  showFile();
}
controls.hidden = false;
select.addEventListener('change', () => {
  const url = new URL(location.href);
  url.searchParams.set('file', select.value);
  history.replaceState(null, '', url);
  showFile();
});
window.addEventListener('popstate', selectFromURL);
selectFromURL();
