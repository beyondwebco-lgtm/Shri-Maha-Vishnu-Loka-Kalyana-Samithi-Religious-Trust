# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: site.spec.ts >> Donation, Bank Details & Donor Form >> displays Axis Bank details and QR code on /donate
- Location: tests\e2e\site.spec.ts:65:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('SRI MAHAVISHNU LOKAKALYANA SAMITHI').first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('SRI MAHAVISHNU LOKAKALYANA SAMITHI').first() with timeout 5000ms
  - waiting for getByText('SRI MAHAVISHNU LOKAKALYANA SAMITHI').first()

```

```yaml
- link "ప్రధాన విషయానికి వెళ్లండి":
  - /url: "#main-content"
- link "🙏 2028 కృష్ణా పుష్కర మహోత్సవం | ఆగస్టు 12 నుండి 23 వరకు ప్రతిపాదిత సేవా కార్యక్రమాలు | మహా అన్నప్రసాద వితరణ | కేవలం ₹80తో ఒక భక్తుడికి అన్నదానం | మీ సహకారం అందించండి 🙏":
  - /url: /krishna-pushkaralu-2028/
- banner:
  - link "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి":
    - /url: /
    - img "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్"
    - text: శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి
  - navigation "ప్రధాన నావిగేషన్":
    - link "ముఖపుట":
      - /url: /
    - link "మా గురించి":
      - /url: /about/
    - link "వ్యవస్థాపకులు":
      - /url: /founder/
    - link "ఆధ్యాత్మిక కార్యక్రమాలు":
      - /url: /spiritual-activities/
    - link "సేవా కార్యక్రమాలు":
      - /url: /social-services/
    - link "కృష్ణా పుష్కరాలు 2028":
      - /url: /krishna-pushkaralu-2028/
    - link "చిత్రమాలిక":
      - /url: /gallery/
    - link "వార్తలు":
      - /url: /news/
    - link "సంప్రదించండి":
      - /url: /contact/
  - button "విరాళం అందించండి"
- main:
  - navigation "బ్రెడ్‌క్రంబ్":
    - link "ముఖపుట":
      - /url: /
    - text: విరాళాలు
  - heading "ధర్మ సేవలో భాగస్వాములు కండి" [level=1]
  - paragraph: ధార్మిక మరియు మహా అన్నప్రసాద వితరణ కార్యక్రమాలలో మీ వంతు సహకారం అందించండి
  - paragraph: అధికారిక బ్యాంకు ఖాతా వివరాలు
  - heading "మహా అన్నప్రసాద వితరణకు మీ సహకారం అందించండి" [level=3]
  - paragraph: 2028 కృష్ణా పుష్కరాల సందర్భంగా మన ట్రస్టు ఆధ్వర్యంలో నిర్వహించనున్న మహా అన్నప్రసాద వితరణ కార్యక్రమానికి భక్తులు బ్యాంకు ద్వారా తమ వంతు సహకారం అందించవచ్చు.
  - paragraph: ఖాతాదారుని పేరు
  - paragraph: SRI MAHAVISHNU LOKAKALYAN
  - paragraph: బ్యాంకు పేరు
  - paragraph: Axis Bank
  - paragraph: ఖాతా సంఖ్య
  - paragraph: "922020030654205"
  - button "ఖాతా సంఖ్యను కాపీ చేయండి"
  - paragraph: ఐఎఫ్‌ఎస్‌సీ కోడ్
  - paragraph: UTIB0004570
  - button "ఐఎఫ్‌ఎస్‌సీ కోడ్‌ను కాపీ చేయండి"
  - paragraph: ఎంఐసీఆర్ కోడ్
  - paragraph: "521211003"
  - paragraph: సంప్రదింపు నంబర్
  - paragraph: "8309116041"
  - paragraph: శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్ తరఫున విరాళాలు స్వీకరించడానికి అధికారికంగా ధృవీకరించబడిన యాక్సిస్ బ్యాంక్ ఖాతా. సందేహాలకు 8309116041 కు సంప్రదించవచ్చు.
  - button "బ్యాంకు వివరాలను కాపీ చేయండి"
  - link "ఫోన్ ద్వారా సంప్రదించండి":
    - /url: tel:+918309116041
  - link "వాట్సాప్ ద్వారా సంప్రదించండి":
    - /url: https://wa.me/918309116041?text=%E0%B0%A8%E0%B0%AE%E0%B0%B8%E0%B1%8D%E0%B0%95%E0%B0%BE%E0%B0%B0%E0%B0%82%20%E0%B0%B8%E0%B1%8D%E0%B0%B5%E0%B0%BE%E0%B0%AE%E0%B0%BF%20%F0%9F%99%8F%20%E0%B0%AE%E0%B0%B9%E0%B0%BE%20%E0%B0%85%E0%B0%A8%E0%B1%8D%E0%B0%A8%E0%B0%AA%E0%B1%8D%E0%B0%B0%E0%B0%B8%E0%B0%BE%E0%B0%A6%20%E0%B0%B5%E0%B0%BF%E0%B0%A4%E0%B0%B0%E0%B0%A3%E0%B0%95%E0%B1%81%20%E0%B0%AC%E0%B1%8D%E0%B0%AF%E0%B0%BE%E0%B0%82%E0%B0%95%E0%B1%81%20%E0%B0%96%E0%B0%BE%E0%B0%A4%E0%B0%BE%20%E0%B0%A6%E0%B1%8D%E0%B0%B5%E0%B0%BE%E0%B0%B0%E0%B0%BE%20%E0%B0%B5%E0%B0%BF%E0%B0%B0%E0%B0%BE%E0%B0%B3%E0%B0%82%20%E0%B0%85%E0%B0%82%E0%B0%A6%E0%B0%BF%E0%B0%82%E0%B0%9A%E0%B0%A1%E0%B0%BE%E0%B0%A8%E0%B0%BF%E0%B0%95%E0%B0%BF%20%E0%B0%B8%E0%B0%82%E0%B0%AA%E0%B1%8D%E0%B0%B0%E0%B0%A6%E0%B0%BF%E0%B0%B8%E0%B1%8D%E0%B0%A4%E0%B1%81%E0%B0%A8%E0%B1%8D%E0%B0%A8%E0%B0%BE%E0%B0%A8%E0%B1%81.
  - text: యూపీఐ క్యూఆర్ విరాళం
  - heading "విరాళం అందించడానికి స్కాన్ చేయండి" [level=3]
  - paragraph: మీ మొబైల్‌లోని యూపీఐ చెల్లింపు యాప్ ద్వారా కింది క్యూఆర్ కోడ్‌ను స్కాన్ చేసి మహా అన్నప్రసాద వితరణ కార్యక్రమానికి మీ వంతు సహకారం అందించండి.
  - img "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి (SRI MAHAVISHNU LOKAKALYAN) అధికారిక యాక్సిస్ బ్యాంక్ యూపీఐ మరియు భారత్ క్యూఆర్ కోడ్"
  - paragraph: ట్రస్ట్ / మర్చంట్ పేరు
  - paragraph: శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి (SRI MAHAVISHNU LOKAKALYAN)
  - button "క్యూఆర్ కోడ్‌ను పెద్దదిగా చూడండి"
  - link "క్యూఆర్ కోడ్‌ను భద్రపరచుకోండి":
    - /url: /images/donation-qr.jpg
  - link "ఫోన్ ద్వారా సంప్రదించండి":
    - /url: tel:+918309116041
  - link "వాట్సాప్ సహాయం":
    - /url: https://wa.me/918309116041?text=%E0%B0%A8%E0%B0%AE%E0%B0%B8%E0%B1%8D%E0%B0%95%E0%B0%BE%E0%B0%B0%E0%B0%82!%20%E2%82%B980%20%E0%B0%B5%E0%B0%BF%E0%B0%B0%E0%B0%BE%E0%B0%B3%E0%B0%82%20(%E0%B0%85%E0%B0%A8%E0%B1%8D%E0%B0%A8%E0%B0%A6%E0%B0%BE%E0%B0%A8%E0%B0%82%20%E0%B0%B8%E0%B1%87%E0%B0%B5)%20%E0%B0%85%E0%B0%82%E0%B0%A6%E0%B0%BF%E0%B0%82%E0%B0%9A%E0%B0%A1%E0%B0%BE%E0%B0%A8%E0%B0%BF%E0%B0%95%E0%B0%BF%20%E0%B0%85%E0%B0%A7%E0%B0%BF%E0%B0%95%E0%B0%BE%E0%B0%B0%E0%B0%BF%E0%B0%95%20%E0%B0%AF%E0%B1%82%E0%B0%AA%E0%B1%80%E0%B0%90%20%2F%20%E0%B0%95%E0%B1%8D%E0%B0%AF%E0%B1%82%E0%B0%86%E0%B0%B0%E0%B1%8D%20%E0%B0%95%E0%B1%8B%E0%B0%A1%E0%B1%8D%20%E0%B0%B5%E0%B0%BF%E0%B0%B5%E0%B0%B0%E0%B0%BE%E0%B0%B2%E0%B0%A8%E0%B1%81%20%E0%B0%A4%E0%B1%86%E0%B0%B2%E0%B0%BF%E0%B0%AF%E0%B0%9C%E0%B1%87%E0%B0%AF%E0%B0%97%E0%B0%B2%E0%B0%B0%E0%B1%81.
  - paragraph: "ఆమోదించబడే యూపీఐ చెల్లింపు యాప్‌లు:"
  - text: BHIM | UPI PhonePe Google Pay Paytm BharatQR
  - heading "అధికారిక ట్రస్ట్ రిజిస్ట్రేషన్ & 80G పన్ను మినహాయింపు వివరాలు" [level=3]
  - paragraph: "సొసైటీకి అందించే అన్ని విరాళములకు ఆదాయపు పన్ను చట్టం 1961, సెక్షన్ 80G(5) (రిజిస్ట్రేషన్ నెం: AAMTS9906KF2022101) ప్రకారం 24-05-2022 నుండి పన్ను మినహాయింపు కలదు."
  - term: సంస్థ పేరు
  - definition: శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్
  - term: సొసైటీ రిజిస్ట్రేషన్ నంబర్ & తేదీ
  - definition: 13KIV 100/13 (14 జూలై 2013)
  - term: 80G(5) రిజిస్ట్రేషన్ నంబర్
  - definition: AAMTS9906KF2022101
  - term: పాన్ నంబర్ (PAN)
  - definition: "AAMTS9906K (అమలు: 24-05-2022)"
  - text: FCRA అనుమతి (విదేశీ విరాళాలు) — ఆమోదితం
  - paragraph: మన ట్రస్ట్‌కు FCRA (ఫారెన్ కరెన్సీ రెగ్యులేషన్ యాక్ట్) ప్రకారం విదేశీ విరాళాలు స్వీకరించడానికి అనుమతి కలదు. విదేశీ భక్తులు మరియు ప్రవాస భారతీయులు (NRIs) అధికారిక FCRA బ్యాంకు వివరాల కోసం ట్రస్ట్ కార్యాలయాన్ని సంప్రదించగలరు.
  - 'link "FCRA వివరాలు: 8309116041"':
    - /url: tel:+918309116041
  - link "వాట్సాప్‌లో FCRA వివరాలు":
    - /url: https://wa.me/918309116041?text=%E0%B0%A8%E0%B0%AE%E0%B0%B8%E0%B1%8D%E0%B0%95%E0%B0%BE%E0%B0%B0%E0%B0%82%20%E0%B0%B8%E0%B1%8D%E0%B0%B5%E0%B0%BE%E0%B0%AE%E0%B0%BF%20%F0%9F%99%8F%20%E0%B0%B5%E0%B0%BF%E0%B0%A6%E0%B1%87%E0%B0%B6%E0%B1%80%20%E0%B0%B5%E0%B0%BF%E0%B0%B0%E0%B0%BE%E0%B0%B3%E0%B0%82%20(FCRA)%20%E0%B0%85%E0%B0%82%E0%B0%A6%E0%B0%BF%E0%B0%82%E0%B0%9A%E0%B0%A1%E0%B0%BE%E0%B0%A8%E0%B0%BF%E0%B0%95%E0%B0%BF%20%E0%B0%9F%E0%B1%8D%E0%B0%B0%E0%B0%B8%E0%B1%8D%E0%B0%9F%E0%B1%8D%20%E0%B0%AF%E0%B1%8A%E0%B0%95%E0%B1%8D%E0%B0%95%20%E0%B0%85%E0%B0%A7%E0%B0%BF%E0%B0%95%E0%B0%BE%E0%B0%B0%E0%B0%BF%E0%B0%95%20FCRA%20%E0%B0%AC%E0%B1%8D%E0%B0%AF%E0%B0%BE%E0%B0%82%E0%B0%95%E0%B1%81%20%E0%B0%B5%E0%B0%BF%E0%B0%B5%E0%B0%B0%E0%B0%BE%E0%B0%B2%E0%B0%A8%E0%B1%81%20%E0%B0%A4%E0%B1%86%E0%B0%B2%E0%B0%BF%E0%B0%AF%E0%B0%9C%E0%B1%87%E0%B0%AF%E0%B0%97%E0%B0%B2%E0%B0%B0%E0%B1%81.
  - img "శ్రీ మహావిష్ణు లోకకళ్యాణ సమితి రిజిస్ట్రేషన్ నెంబర్, పాన్ మరియు 80G పన్ను మినహాయింపు అధికారిక ప్రకటన"
  - paragraph: సమితి అధికారిక రిజిస్ట్రేషన్ మరియు 80G పన్ను మినహాయింపు ప్రకటన పత్రం
  - paragraph: 2028 కృష్ణా పుష్కర మహా అన్నదానం
  - heading "కేవలం ₹80తో ఒక భక్తుడికి అన్నదానం" [level=2]
  - heading "🌹 కేవలం రూ. 80/- లు మాత్రమే... 🌹" [level=3]
  - paragraph: అవును భక్తులారా... కేవలం 80 రూపాయలు!
  - paragraph: మీరు ఇచ్చే ఈ చిన్న 80 రూపాయల సహకారంతో పుష్కరానికి వచ్చిన ఒక్క భక్తుడికి అన్నప్రసాదం అందించాలనేది మా సంకల్పం.
  - paragraph: ఒక్కరి ఆకలి తీర్చే మహత్తర సేవలో మీరు కూడా భాగస్వాములు కావచ్చు.
  - paragraph: ఒక పూట భోజనానికి మనం హోటల్‌లో 80 రూపాయలు ఖర్చు పెడతాం. అదే 80 రూపాయలు ఇక్కడ అందిస్తే, మీ పేరు మీద లేదా మీ పితృదేవతల స్మరణార్థం అన్నదానానికి సహకారం అందించవచ్చు.
  - paragraph: "మీరు అందించదలచిన విరాళం మొత్తాన్ని ఎంచుకోండి:"
  - button "₹80 ఒక భక్తుడికి అన్నదానం":
    - text: ₹80
    - paragraph: ఒక భక్తుడికి అన్నదానం
  - button "₹400 ఐదుగురు భక్తులకు అన్నదానం":
    - text: ₹400
    - paragraph: ఐదుగురు భక్తులకు అన్నదానం
  - button "₹800 పది మంది భక్తులకు అన్నదానం":
    - text: ₹800
    - paragraph: పది మంది భక్తులకు అన్నదానం
  - button "₹4,000 యాభై మంది భక్తులకు అన్నదానం":
    - text: ₹4,000
    - paragraph: యాభై మంది భక్తులకు అన్నదానం
  - button "₹8,000 వంద మంది భక్తులకు అన్నదానం":
    - text: ₹8,000
    - paragraph: వంద మంది భక్తులకు అన్నదానం
  - button "₹80,000 వెయ్యి మంది భక్తులకు అన్నదానం":
    - text: ₹80,000
    - paragraph: వెయ్యి మంది భక్తులకు అన్నదానం
  - text: మీకు నచ్చిన మొత్తం (మీ శక్తి కొలది అన్నదానం) ₹
  - textbox "మీకు నచ్చిన మొత్తం (మీ శక్తి కొలది అన్నదానం)":
    - /placeholder: "ఉదా: 1600"
  - text: "ఎంచుకున్న విరాళం: ₹800"
  - paragraph: మీ సహకారంతో 10 మంది భక్తులకు అన్నప్రసాదం అందించవచ్చు.
  - paragraph: "గమనిక: పై లెక్కలు ఒక్క భక్తుడి భోజనానికి ₹80 ప్రతిపాదిత వ్యయం ఆధారంగా చూపించబడినవి."
  - paragraph: మీ శక్తి కొలది ఎంతమందికైనా అన్నదానం చేయవచ్చు.
  - paragraph: “డబ్బు ఎంత అనేది ముఖ్యం కాదు భక్తులారా... మనసు ముఖ్యం.”
  - button "విరాళం అందించండి"
  - table:
    - rowgroup:
      - row "మీరు అందించే విరాళం అన్నప్రసాద వితరణ":
        - columnheader "మీరు అందించే విరాళం"
        - columnheader "అన్నప్రసాద వితరణ"
    - rowgroup:
      - row "₹80 ఒక భక్తుడికి అన్నదానం":
        - cell "₹80"
        - cell "ఒక భక్తుడికి అన్నదానం"
      - row "₹400 ఐదుగురు భక్తులకు అన్నదానం":
        - cell "₹400"
        - cell "ఐదుగురు భక్తులకు అన్నదానం"
      - row "₹800 పది మంది భక్తులకు అన్నదానం":
        - cell "₹800"
        - cell "పది మంది భక్తులకు అన్నదానం"
      - row "₹4,000 యాభై మంది భక్తులకు అన్నదానం":
        - cell "₹4,000"
        - cell "యాభై మంది భక్తులకు అన్నదానం"
      - row "₹8,000 వంద మంది భక్తులకు అన్నదానం":
        - cell "₹8,000"
        - cell "వంద మంది భక్తులకు అన్నదానం"
      - row "₹80,000 వెయ్యి మంది భక్తులకు అన్నదానం":
        - cell "₹80,000"
        - cell "వెయ్యి మంది భక్తులకు అన్నదానం"
      - row "మీకు నచ్చిన మొత్తం మీ శక్తి కొలది అన్నదానం":
        - cell "మీకు నచ్చిన మొత్తం"
        - cell "మీ శక్తి కొలది అన్నదానం"
  - paragraph: పితృదేవతల స్మరణార్థం అన్నదానం
  - heading "🕉️ పుష్కరాలలో అన్నదానం యొక్క విశిష్టత 🕉️" [level=2]
  - paragraph: మన తాతలు, ముత్తాతలు... మన కోసం బ్రతికారు. మనల్ని కడుపు నిండా పెంచారు.
  - paragraph: పుష్కర సమయంలో వారి స్మరణార్థం మనం చేసే అన్నదానం ఎంతో పవిత్రమైన సేవగా మన ధార్మిక సంప్రదాయంలో భావించబడుతుంది.
  - paragraph: పుష్కరాలలో పితృదేవతల పేరున అన్నదానం చేయడం ద్వారా వారికి పుణ్యఫలం చేకూరుతుందని భక్తుల విశ్వాసం.
  - paragraph: పితృదేవతల ఆత్మశాంతి కోసం, కుటుంబ శ్రేయస్సు కోసం మరియు సమస్త ప్రజల సుఖశాంతుల కోసం అన్నదాన కార్యక్రమంలో భాగస్వాములు కండి.
  - paragraph: ఈ రోజు మనం చేసే అన్నదానం, రేపటి తరాలకు సేవా భావాన్ని అందించే గొప్ప మార్గం.
  - text: అన్నదానం – మహాదానం అన్నదాత – సుఖీభవ
  - heading "మీ విరాళం వివరాలను తెలియజేయండి" [level=3]
  - paragraph: మీరు పంపిన వివరాలు వాట్సాప్ ద్వారా నేరుగా ట్రస్ట్ కార్యాలయ నంబర్ (+91 83091 16041) కు చేరుతాయి.
  - text: దాత పేరు *
  - textbox "దాత పేరు *" [required]:
    - /placeholder: మీ పూర్తి పేరు
  - text: మొబైల్ నంబర్ *
  - textbox "మొబైల్ నంబర్ *" [required]:
    - /placeholder: "ఉదా: +919848000000"
  - text: గ్రామం లేదా ప్రాంతం *
  - textbox "గ్రామం లేదా ప్రాంతం *" [required]:
    - /placeholder: "ఉదా: బాపులపాడు / హనుమాన్ జంక్షన్"
  - text: గోత్రం (ఐచ్ఛికం)
  - textbox "గోత్రం (ఐచ్ఛికం)":
    - /placeholder: మీ గోత్రం (తెలిసినట్లయితే)
  - text: ఎవరి స్మరణార్థం అన్నదానం చేయాలనుకుంటున్నారు? *
  - textbox "ఎవరి స్మరణార్థం అన్నదానం చేయాలనుకుంటున్నారు? *" [required]:
    - /placeholder: మీ పేరు లేదా మీ పితృదేవతల పేరు
  - text: విరాళం మొత్తం (₹) *
  - spinbutton "విరాళం మొత్తం (₹) *" [required]: "800"
  - text: చెల్లింపు లావాదేవీ సంఖ్య
  - textbox "చెల్లింపు లావాదేవీ సంఖ్య":
    - /placeholder: యూపీఐ రిఫరెన్స్ / యూటీఆర్ నంబర్
  - 'checkbox "విదేశీ విరాళం (FCRA — ఫారెన్ కరెన్సీ రెగ్యులేషన్ యాక్ట్): నేను విదేశాల నుండి (NRI / విదేశీ ఖాతా ద్వారా) విరాళం అందించాలనుకుంటున్నాను."'
  - strong: "విదేశీ విరాళం (FCRA — ఫారెన్ కరెన్సీ రెగ్యులేషన్ యాక్ట్):"
  - text: నేను విదేశాల నుండి (NRI / విదేశీ ఖాతా ద్వారా) విరాళం అందించాలనుకుంటున్నాను. మీ సందేశం
  - textbox "మీ సందేశం":
    - /placeholder: మీ ఆకాంక్షలు లేదా ఇతర వివరాలు...
  - text: "గమనిక: విరాళం ట్రస్ట్ బ్యాంకు ఖాతాకు చేరినట్లు కార్యాలయం ధృవీకరించిన తర్వాత మాత్రమే చెల్లింపు పూర్తయినట్లు పరిగణించబడుతుంది."
  - button "విరాళం వివరాలను పంపండి"
  - link "చెల్లింపు తర్వాత వాట్సాప్‌లో పంపండి":
    - /url: https://wa.me/918309116041?text=%E0%B0%A8%E0%B0%AE%E0%B0%B8%E0%B1%8D%E0%B0%95%E0%B0%BE%E0%B0%B0%E0%B0%82%20%E0%B0%B8%E0%B1%8D%E0%B0%B5%E0%B0%BE%E0%B0%AE%E0%B0%BF%20%F0%9F%99%8F%0A%E0%B0%A8%E0%B1%87%E0%B0%A8%E0%B1%81%20%E0%B0%B5%E0%B0%BF%E0%B0%B0%E0%B0%BE%E0%B0%B3%E0%B0%82%20%E0%B0%9A%E0%B1%86%E0%B0%B2%E0%B1%8D%E0%B0%B2%E0%B0%BF%E0%B0%82%E0%B0%9A%E0%B0%BE%E0%B0%A8%E0%B1%81.%20%E0%B0%A8%E0%B0%BE%20%E0%B0%B5%E0%B0%BF%E0%B0%B5%E0%B0%B0%E0%B0%BE%E0%B0%B2%E0%B1%81%3A%0A%E0%B0%B5%E0%B0%BF%E0%B0%B0%E0%B0%BE%E0%B0%B3%E0%B0%82%20%E0%B0%AE%E0%B1%8A%E0%B0%A4%E0%B1%8D%E0%B0%A4%E0%B0%82%3A%20%E2%82%B9800%0A%E0%B0%9A%E0%B1%86%E0%B0%B2%E0%B1%8D%E0%B0%B2%E0%B0%BF%E0%B0%82%E0%B0%AA%E0%B1%81%20%E0%B0%B8%E0%B1%8D%E0%B0%95%E0%B1%8D%E0%B0%B0%E0%B1%80%E0%B0%A8%E0%B1%8D%E2%80%8C%E0%B0%B7%E0%B0%BE%E0%B0%9F%E0%B1%8D%E2%80%8C%E0%B0%A8%E0%B1%81%20%E0%B0%9C%E0%B0%A4%E0%B0%9A%E0%B1%87%E0%B0%B8%E0%B1%8D%E0%B0%A4%E0%B1%81%E0%B0%A8%E0%B1%8D%E0%B0%A8%E0%B0%BE%E0%B0%A8%E0%B1%81.
  - heading "🙏 మీ సహకారం... మా బాధ్యత 🙏" [level=2]
  - paragraph: భక్తులారా... పుష్కరాలు పన్నెండు రోజుల పవిత్ర సమయం. ఈ పన్నెండు రోజుల్లో మనం చేసే సేవ ఎంతో మందికి ఉపయోగపడుతుంది.
  - paragraph: దయచేసి మీ వంతు సహకారం అందించండి.
  - paragraph: ఒక్కరికి అన్నం పెట్టండి... వంద మందికి అన్నం పెట్టండి... మీ పితృదేవతల స్మరణార్థం ఈ మహా అన్నదాన కార్యక్రమంలో భాగస్వాములు కండి.
  - paragraph: మీరు అందించే ప్రతి విరాళం మా సేవా సంకల్పానికి తోడ్పడుతుంది.
  - text: అన్నదానం – మహాదానం అన్నదాత – సుఖీభవ మానవ సేవే మాధవ సేవ
  - paragraph: "విరాళాలు అందించడానికి సంప్రదించండి:"
  - paragraph: శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ట్రస్ట్
  - paragraph: "ఫోన్ నంబర్లు: 8309116041, 7799615413"
  - button "విరాళం అందించండి"
  - link "ఫోన్ చేయండి":
    - /url: tel:+918309116041
  - link "వాట్సాప్ ద్వారా సంప్రదించండి":
    - /url: https://wa.me/918309116041?text=%E0%B0%A8%E0%B0%AE%E0%B0%B8%E0%B1%8D%E0%B0%95%E0%B0%BE%E0%B0%B0%E0%B0%82%20%E0%B0%B8%E0%B1%8D%E0%B0%B5%E0%B0%BE%E0%B0%AE%E0%B0%BF%20%F0%9F%99%8F%202028%20%E0%B0%95%E0%B1%83%E0%B0%B7%E0%B1%8D%E0%B0%A3%E0%B0%BE%20%E0%B0%AA%E0%B1%81%E0%B0%B7%E0%B1%8D%E0%B0%95%E0%B0%B0%20%E0%B0%AE%E0%B0%B9%E0%B0%BE%20%E0%B0%85%E0%B0%A8%E0%B1%8D%E0%B0%A8%E0%B0%AA%E0%B1%8D%E0%B0%B0%E0%B0%B8%E0%B0%BE%E0%B0%A6%20%E0%B0%B5%E0%B0%BF%E0%B0%A4%E0%B0%B0%E0%B0%A3%E0%B0%B2%E0%B1%8B%20%E0%B0%B8%E0%B0%B9%E0%B0%95%E0%B0%BE%E0%B0%B0%E0%B0%82%20%E0%B0%85%E0%B0%82%E0%B0%A6%E0%B0%BF%E0%B0%82%E0%B0%9A%E0%B0%BE%E0%B0%B2%E0%B0%A8%E0%B0%BF%20%E0%B0%85%E0%B0%A8%E0%B1%81%E0%B0%95%E0%B1%81%E0%B0%82%E0%B0%9F%E0%B1%81%E0%B0%A8%E0%B1%8D%E0%B0%A8%E0%B0%BE%E0%B0%A8%E0%B1%81.
- region "2028 కృష్ణా పుష్కర మహా అన్నదానం దృశ్యం":
  - paragraph: కృష్ణమ్మ తల్లి సాక్షిగా మహా అన్నప్రసాద వితరణ
  - paragraph: 2028 కృష్ణా పుష్కర మహోత్సవం సందర్భంగా పితృదేవతల స్మరణార్థం మరియు భక్తుల ఆకలి తీర్చేందుకు కేవలం ₹80తో అన్నదాన సేవలో భాగస్వాములు కండి.
  - img "కృష్ణమ్మ తల్లి, 2028 కృష్ణా పుష్కరాలు మరియు మహా అన్నప్రసాద వితరణ దృశ్యం"
  - paragraph: అన్నదానం – మహాదానం • అన్నదాత – సుఖీభవ
  - button "విరాళం అందించండి (₹80)"
  - link "పుష్కర వివరాలు":
    - /url: /krishna-pushkaralu-2028/
- contentinfo:
  - img "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్"
  - heading "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్" [level=2]
  - paragraph: "రిజిస్ట్రేషన్ నెం: 13KIV 100/13 • 80G & FCRA అధీకృత ట్రస్ట్"
  - paragraph: సనాతన ధర్మ పరిరక్షణ, శ్రీనివాస కల్యాణాలు, ఆలయ జీర్ణోద్ధరణలు మరియు నిరంతర అన్నదాన, విద్యా, సామాజిక సేవా కార్యక్రమాలతో సమాజ శ్రేయస్సు కోసం అంకితమైన ధార్మిక సంస్థ.
  - link "ఫేస్‌బుక్":
    - /url: https://www.facebook.com/srinivas.marepalli.31
  - link "ది లీడర్స్ పేజ్":
    - /url: https://theleaderspage.com/shri-maha-vishnu-loka-kalyana-samithi-religious-trust/
  - heading "ముఖ్యమైన లింకులు" [level=3]
  - list:
    - listitem:
      - link "ముఖపుట":
        - /url: /
    - listitem:
      - link "మా గురించి":
        - /url: /about/
    - listitem:
      - link "వ్యవస్థాపకులు":
        - /url: /founder/
    - listitem:
      - link "ఆధ్యాత్మిక కార్యక్రమాలు":
        - /url: /spiritual-activities/
    - listitem:
      - link "సేవా కార్యక్రమాలు":
        - /url: /social-services/
    - listitem:
      - link "కృష్ణా పుష్కరాలు 2028":
        - /url: /krishna-pushkaralu-2028/
    - listitem:
      - link "మహా అన్నప్రసాద వితరణ":
        - /url: /annadanam/
    - listitem:
      - link "విరాళాలు":
        - /url: /donate/
    - listitem:
      - link "కార్యక్రమాలు":
        - /url: /events/
    - listitem:
      - link "చిత్రమాలిక":
        - /url: /gallery/
    - listitem:
      - link "వీడియోలు":
        - /url: /videos/
    - listitem:
      - link "పురస్కారాలు":
        - /url: /achievements/
    - listitem:
      - link "వార్తలు":
        - /url: /news/
    - listitem:
      - link "సంప్రదించండి":
        - /url: /contact/
  - heading "సంప్రదింపు వివరాలు" [level=3]
  - paragraph: "శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి, డోర్ నెం: 5-56/3, సాయి గౌతమ్ స్కూల్ ప్రక్కన, కె.యస్. టాకీస్ రోడ్డు, బాపులపాడు గ్రామం, బాపులపాడు మండలం, కృష్ణా జిల్లా, ఆంధ్రప్రదేశ్, భారతదేశం — పిన్: 521105"
  - link "+91 83091 16041":
    - /url: tel:+918309116041
  - text: •
  - link "+91 77996 15413":
    - /url: tel:+917799615413
  - link "srinivasacharyulumarepalli@gmail.com":
    - /url: mailto:srinivasacharyulumarepalli@gmail.com
  - paragraph: సర్వే జనాః సుఖినో భవంతు
  - paragraph: © శ్రీ మహా విష్ణు లోక కళ్యాణ సమితి ధార్మిక ట్రస్ట్. సర్వ హక్కులు ప్రత్యేకించబడినవి.
  - link "గోప్యతా విధానం":
    - /url: /privacy-policy/
  - link "నిబంధనలు మరియు షరతులు":
    - /url: /terms/
- button "విరాళం అందించండి"
- link "ట్రస్ట్‌కు ఫోన్ చేయండి":
  - /url: tel:+918309116041
- link "వాట్సాప్ ద్వారా సంప్రదించండి":
  - /url: https://wa.me/918309116041?text=%E0%B0%A8%E0%B0%AE%E0%B0%B8%E0%B1%8D%E0%B0%95%E0%B0%BE%E0%B0%B0%E0%B0%82%2C%20%E0%B0%B6%E0%B1%8D%E0%B0%B0%E0%B1%80%20%E0%B0%AE%E0%B0%B9%E0%B0%BE%20%E0%B0%B5%E0%B0%BF%E0%B0%B7%E0%B1%8D%E0%B0%A3%E0%B1%81%20%E0%B0%B2%E0%B1%8B%E0%B0%95%20%E0%B0%95%E0%B0%B3%E0%B1%8D%E0%B0%AF%E0%B0%BE%E0%B0%A3%20%E0%B0%B8%E0%B0%AE%E0%B0%BF%E0%B0%A4%E0%B0%BF%20%E0%B0%A7%E0%B0%BE%E0%B0%B0%E0%B1%8D%E0%B0%AE%E0%B0%BF%E0%B0%95%20%E0%B0%9F%E0%B1%8D%E0%B0%B0%E0%B0%B8%E0%B1%8D%E0%B0%9F%E0%B1%8D%20%E0%B0%97%E0%B1%81%E0%B0%B0%E0%B0%BF%E0%B0%82%E0%B0%9A%E0%B0%BF%20%E0%B0%B5%E0%B0%BF%E0%B0%B5%E0%B0%B0%E0%B0%BE%E0%B0%B2%E0%B1%81%20%E0%B0%A4%E0%B1%86%E0%B0%B2%E0%B1%81%E0%B0%B8%E0%B1%81%E0%B0%95%E0%B1%8B%E0%B0%B5%E0%B0%BE%E0%B0%B2%E0%B0%A8%E0%B0%BF%20%E0%B0%85%E0%B0%A8%E0%B1%81%E0%B0%95%E0%B1%81%E0%B0%82%E0%B0%9F%E0%B1%81%E0%B0%A8%E0%B1%8D%E0%B0%A8%E0%B0%BE%E0%B0%A8%E0%B1%81.
- alert
```

# Test source

```ts
  1   | import { test, expect } from "@playwright/test";
  2   | import AxeBuilder from "@axe-core/playwright";
  3   | 
  4   | const PUBLIC_ROUTES = [
  5   |   "/",
  6   |   "/about",
  7   |   "/achievements",
  8   |   "/annadanam",
  9   |   "/contact",
  10  |   "/donate",
  11  |   "/events",
  12  |   "/founder",
  13  |   "/gallery",
  14  |   "/krishna-pushkaralu-2028",
  15  |   "/news",
  16  |   "/privacy-policy",
  17  |   "/social-services",
  18  |   "/spiritual-activities",
  19  |   "/terms",
  20  |   "/videos",
  21  | ];
  22  | 
  23  | const VIEWPORTS = [320, 360, 375, 390, 414, 768, 1024, 1280, 1440, 1920];
  24  | 
  25  | test.describe("Public Routes & Runtime Health", () => {
  26  |   for (const route of PUBLIC_ROUTES) {
  27  |     test(`renders ${route} without console or network errors`, async ({ page }) => {
  28  |       const consoleErrors: string[] = [];
  29  |       const pageErrors: string[] = [];
  30  |       const failedRequests: string[] = [];
  31  | 
  32  |       page.on("console", (msg) => {
  33  |         if (msg.type() === "error") consoleErrors.push(msg.text());
  34  |       });
  35  |       page.on("pageerror", (err) => pageErrors.push(err.message));
  36  |       page.on("response", (res) => {
  37  |         if (
  38  |           res.url().startsWith("http://127.0.0.1:4173") &&
  39  |           res.status() >= 400 &&
  40  |           !res.url().includes(".__PAGE__.txt")
  41  |         ) {
  42  |           failedRequests.push(`${res.status()} ${res.url()}`);
  43  |         }
  44  |       });
  45  | 
  46  |       const response = await page.goto(route, { waitUntil: "networkidle" });
  47  |       expect(response?.status()).toBe(200);
  48  |       await expect(page.locator("html")).toHaveAttribute("lang", "te");
  49  | 
  50  |       expect(pageErrors).toEqual([]);
  51  |       expect(failedRequests).toEqual([]);
  52  |     });
  53  |   }
  54  | 
  55  |   test("renders custom 404 page for unknown routes", async ({ page }) => {
  56  |     const response = await page.goto("/this-route-does-not-exist-404", {
  57  |       waitUntil: "networkidle",
  58  |     });
  59  |     expect(response?.status()).toBe(404);
  60  |     await expect(page.locator("body")).toBeVisible();
  61  |   });
  62  | });
  63  | 
  64  | test.describe("Donation, Bank Details & Donor Form", () => {
  65  |   test("displays Axis Bank details and QR code on /donate", async ({ page }) => {
  66  |     await page.goto("/donate", { waitUntil: "networkidle" });
  67  |     await expect(page.getByText("922020030654205").first()).toBeVisible();
  68  |     await expect(page.getByText("UTIB0004570").first()).toBeVisible();
  69  |     await expect(page.getByText("521211003").first()).toBeVisible();
> 70  |     await expect(page.getByText("SRI MAHAVISHNU LOKAKALYANA SAMITHI").first()).toBeVisible();
      |                                                                                ^ Error: expect(locator).toBeVisible() failed
  71  | 
  72  |     const qrImg = page.locator('img[src*="donation-qr.jpg"]').first();
  73  |     await expect(qrImg).toBeVisible();
  74  |     const naturalWidth = await qrImg.evaluate((el: HTMLImageElement) => el.naturalWidth);
  75  |     expect(naturalWidth).toBeGreaterThan(0);
  76  |   });
  77  | });
  78  | 
  79  | test.describe("Responsive Overflow Checks", () => {
  80  |   for (const width of VIEWPORTS) {
  81  |     test(`no horizontal overflow on / at ${width}px`, async ({ page }) => {
  82  |       await page.setViewportSize({ width, height: 800 });
  83  |       await page.goto("/", { waitUntil: "networkidle" });
  84  |       const overflow = await page.evaluate(() => {
  85  |         return document.documentElement.scrollWidth > window.innerWidth;
  86  |       });
  87  |       expect(overflow).toBe(false);
  88  |     });
  89  |   }
  90  | });
  91  | 
  92  | test.describe("Accessibility (axe-core)", () => {
  93  |   test("homepage has no critical or serious axe violations", async ({ page }) => {
  94  |     await page.goto("/", { waitUntil: "networkidle" });
  95  |     const results = await new AxeBuilder({ page })
  96  |       .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
  97  |       .analyze();
  98  |     const criticalOrSerious = results.violations.filter(
  99  |       (v) => v.impact === "critical" || v.impact === "serious"
  100 |     );
  101 |     expect(criticalOrSerious).toEqual([]);
  102 |   });
  103 | 
  104 |   test("/donate has no critical or serious axe violations", async ({ page }) => {
  105 |     await page.goto("/donate", { waitUntil: "networkidle" });
  106 |     const results = await new AxeBuilder({ page })
  107 |       .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
  108 |       .analyze();
  109 |     const criticalOrSerious = results.violations.filter(
  110 |       (v) => v.impact === "critical" || v.impact === "serious"
  111 |     );
  112 |     expect(criticalOrSerious).toEqual([]);
  113 |   });
  114 | });
  115 | 
```