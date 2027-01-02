import json,glob,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
P={json.load(open(f))['slug']:json.load(open(f)) for f in glob.glob('src/data/posts/*.json')}
def url(slug):
    d=P[slug]['date'][:10].split('-'); return f"/{d[0]}/{d[1]}/{d[2]}/{slug}/"
def link(slug,text): return f'<a href="{slug if slug.startswith("http") else url(slug)}">{text}</a>'
def bars(rows,fmt=lambda v:f"{v:,}",cap=""):
    mx=max(r[1] for r in rows)
    h='<figure class="trk-chart"><figcaption>'+cap+'</figcaption><ul class="trk-bars">'
    for i,(lab,v,*_) in enumerate(rows):
        hl=' trk-hl' if i==len(rows)-1 else ''
        h+=f'<li class="{hl.strip()}"><span class="trk-lab">{lab}</span><span class="trk-track"><span class="trk-fill" style="width:{max(2,round(v/mx*100,1))}%"></span></span><span class="trk-val">{fmt(v)}</span></li>'
    return h+'</ul></figure>'
def table(head,rows):
    h='<figure class="wp-block-table"><table><thead><tr>'+''.join(f'<th>{x}</th>' for x in head)+'</tr></thead><tbody>'
    for r in rows: h+='<tr>'+''.join(f'<td>{x}</td>' for x in r)+'</tr>'
    return h+'</tbody></table></figure>'

measles=[("14 Oct",1073,"IFRC operation update, 22 Oct (suspected deaths)","measles-outbreak-passes-200000-suspected-cases"),
("8 Nov",1282,"DGHS, via The Business Standard","measles-death-toll-1282-bangladesh-outbreak-november"),
("10 Nov",1289,"DGHS, via The Business Standard","measles-deaths-1289-241556-suspected-cases-november-10"),
("13 Nov",1304,"DGHS, via bdnews24.com and The Business Standard","measles-deaths-1304-245562-suspected-cases-november-13"),
("17 Nov",1323,"DGHS","measles-deaths-1323-dengue-deaths-pass-500-november-17"),
("19 Nov",1336,"DGHS, via The Business Standard","measles-deaths-1336-health-scorecard-leaves-out-measles"),
("24 Nov",1361,"DGHS, via bdnews24.com","measles-vaccine-questions-iedcr-antibody-study-24-percent-unprotected"),
("28 Nov",1385,"DGHS bulletin, via The Financial Express","measles-deaths-reach-1385-eight-more-961-new-symptomatic-cases"),
("2 Dec",1402,"DGHS, via The Business Standard","measles-deaths-pass-1400-vaccination-older-children-women-before-pregnancy"),
("4 Dec",1409,"DGHS, via The Business Standard","measles-deaths-1409-dengue-cases-ease-december-notifiable-disease"),
("6 Dec",1422,"DGHS","devlens-analysis-mpox-measles-dengue-health-system-run-on-projects"),
("7 Dec",1425,"DGHS bulletin, via The Financial Express","measles-deaths-1425-mpox-patient-improving-three-contacts-isolated"),
("9 Dec",1436,"DGHS, via bdnews24.com","https://bdnews24.com/health/r51ocytada"),
("10 Dec",1438,"DGHS, via bdnews24.com","https://bdnews24.com/health/1bzpmbbc63"),
("11 Dec",1442,"DGHS, via Jago News (1,335 with symptoms, 107 confirmed)","https://www.jagonews24.com/en/national/news/99451"),
("21 Dec",1480,"DGHS, via The Daily Star (1,373 suspected, 107 confirmed)","https://www.thedailystar.net/news/bangladesh/news/six-more-children-die-measles-symptoms-4366696"),
("23 Dec",1489,"DGHS bulletin, via The Financial Express (1,382 with symptoms, 107 confirmed)","https://thefinancialexpress.com.bd/health/five-more-die-with-measles-symptoms-in-bangladesh"),
("26 Dec",1497,"DGHS, via The Daily Star (1,390 suspected, 107 confirmed)","https://www.thedailystar.net/news/bangladesh/news/two-more-die-measles-symptoms-4370636"),
("29 Dec",1503,"DGHS, via The Business Standard (1,396 suspected, 107 confirmed)","https://www.tbsnews.net/bangladesh/health/three-more-children-die-measles-symptoms-1646361"),
("30 Dec",1505,"DGHS, via The Business Standard (1,398 suspected, 107 confirmed)","https://www.tbsnews.net/bangladesh/health/two-more-children-die-measles-symptoms-death-toll-rises-1505-1647231"),
("31 Dec",1507,"DGHS, via The Business Standard (1,400 suspected, 107 confirmed)","https://www.tbsnews.net/bangladesh/health/measles-death-toll-reaches-1507-2-more-children-die-1648246")]
mcases=[("8 Nov",238840),("10 Nov",241556),("13 Nov",245562),("17 Nov",250797),("19 Nov",253408),("24 Nov",259190),("10 Dec",277875),("21 Dec",288285),("23 Dec",290123),("26 Dec",292570),("29 Dec",295436),("30 Dec",296333),("31 Dec",297233)]
dmonth=[("June",13,2907),("July",36,9206),("August",43,20536),("September",148,43774),("October",174,53000)]
dnov=[("Nov 2023",40716),("Nov 2024",29652),("Nov 2025",24535),("Nov 2026",44691)]
ddeaths=[("7 Nov",458,1674,"dengue-458-deaths-147580-cases-november-2026"),("9 Nov",466,2260,"dengue-2260-admissions-466-deaths-november-9"),
("10 Nov",474,1595,"dengue-1595-admissions-474-deaths-november-10"),("11 Nov",478,1900,"dengue-1900-admissions-478-deaths-november-11"),
("12 Nov",481,1960,"dengue-1960-admissions-481-deaths-november-12"),("13 Nov",483,1255,"dengue-1255-admissions-483-deaths-november-13"),
("18 Nov",508,1674,"dengue-1674-admissions-508-deaths-november-18"),("6 Dec",537,None,"devlens-analysis-mpox-measles-dengue-health-system-run-on-projects"),
("8 Dec",540,792,"https://bdnews24.com/health/4c3a2n798d"),("9 Dec",542,696,"https://bdnews24.com/health/8n7xb05xgx"),
("10 Dec",545,690,"https://bdnews24.com/health/gtv8g3gsff"),("11 Dec",546,417,"https://bdnews24.com/health/p0z7aw6yo8"),
("20 Dec",561,427,"https://bdnews24.com/health/ctkzuu84m1"),("21 Dec",562,398,"https://www.thedailystar.net/news/healthcare/disease/news/one-die-dengue-398-hospitalised-24-hours-4366281"),
("22 Dec",564,269,"https://bdnews24.com/health/4c3vqp4lae"),("23 Dec",565,212,"https://bdnews24.com/health/csb2z3qqzm"),
("26 Dec",565,191,"https://www.dhakatribune.com/bangladesh/health/428642/dengue-no-deaths-reported-191-hospitalized-in"),("30 Dec",565,213,"https://bonikbarta.com/bangladesh/IdlrXGRWDUxYZTFv/"),("31 Dec",565,180,"https://bdnews24.com/health/6972l61djb")]
dyear=[("2019",179),("2020",7),("2021",105),("2022",281),("2023",1705),("2024",575),("2025",413),("2026",565)]

c='<p class="trk-lede">Bangladesh is living through a measles outbreak that has killed more than 1,500 people, almost all children, and a dengue season that has run far past its usual peak. This page brings together the official daily figures Devlens has reported since October, so you can see the trend in one place instead of one day at a time.</p>'
c+='<div class="trk-kpis"><div><strong>1,507</strong><span>measles deaths since 15 March (1,400 with symptoms, 107 confirmed)</span><small>to 31 Dec 2026</small></div><div><strong>565</strong><span>dengue deaths in 2026, more than all of 2025 (413)</span><small>full year, to 31 Dec 2026</small></div><div><strong>44,691</strong><span>dengue cases in November, the most of any November on record</span><small>Nov 2026</small></div><div><strong>24%</strong><span>of sampled children had no protective measles antibodies (IEDCR, about 300 children, 3 districts)</span><small>reported 25 Nov</small></div></div>'
c+='<h2 class="wp-block-heading">What the numbers show</h2><ul><li>Measles deaths kept rising through November by about five a day, even after four vaccination rounds in six months. Suspected cases passed a quarter of a million on 17 November. From 8 to 11 December, between two and seven deaths were reported each day.</li><li>Dengue usually eases after the monsoon. In 2026 it did the opposite: October had more dengue deaths than any other month of the year and November had more cases than any November since records began, including 2023, the worst dengue year Bangladesh has had. Daily admissions have fallen: 180 on 31 December, against 1,152 on 25 November.</li><li>Most dengue patients are now treated outside Dhaka city (79% of cases in 2026), where hospitals have fewer beds for severe cases.</li><li>Both counts include only patients who reach hospital, so the real burden is higher.</li></ul>'
c+='<h2 class="wp-block-heading">Measles</h2>'+bars([(a,b) for a,b,*_ in measles],cap="Measles deaths since 15 March 2026, running total by DGHS report date. The 14 October figure is the IFRC count of suspected deaths.")
c+=bars(mcases,cap="Suspected measles cases since 15 March 2026, running total. The 10 December figure is from DGHS, via The Financial Express, the 21 December figure via The Daily Star, the 23 December figure via The Financial Express, the 26 December figure via The Daily Star and the 29, 30 and 31 December figures via The Business Standard.")
c+=table(["Date (24 hours to 8am)","Deaths since 15 March","Source","Read"],[[a,f"{b:,}",s,link(sl,"Read")] for a,b,s,sl in measles])
c+='<h2 class="wp-block-heading">Dengue</h2>'+bars(dnov,cap="Dengue cases in November, by year")
c+=bars([(a,b) for a,b,_ in dmonth],cap="Dengue deaths by month, 2026")
c+=bars([(a,v) for a,_,v in dmonth],cap="Dengue hospital admissions by month, 2026 (October is about 53,000)")
c+=bars(dyear,cap="Dengue deaths a year.")
c+=table(["Date (24 hours to 8am)","Deaths this year","Admitted that day","Read"],[[a,f"{b:,}",(f"{v:,}" if v else "not reported"),link(sl,"Read")] for a,b,v,sl in ddeaths])
c+='<h2 class="wp-block-heading">Read more</h2><ul>'
for sl,t in [("devlens-analysis-dengue-2026-196496-cases-565-deaths-79-percent-outside-dhaka","Devlens Analysis: Four in five dengue cases are now outside Dhaka"),("who-pays-for-health-care-bangladesh-aid-falls-dengue-measles","Devlens Special: Who pays for health care in Bangladesh as aid falls?"),("devlens-analysis-mpox-measles-dengue-health-system-run-on-projects","Devlens Analysis: Outbreaks test a health system run on projects"),("measles-november-cases-above-october-catch-up-campaign-sylhet-infants","Measles cases rose in November despite the catch-up drive"),("dengue-november-2026-record-44691-cases-post-monsoon","Dengue: November 2026 worst on record"),("who-coxs-bazar-october-measles-3034-cases-dengue-14-deaths-health-appeal-56-million","WHO: measles and dengue persist in the Rohingya camps")]:
    c+=f'<li>{link(sl,t)}</li>'
c+='</ul><h2 class="wp-block-heading">About these figures</h2><p class="trk-note">All counts come from the Directorate General of Health Services (DGHS) daily bulletins, as reported by the outlets named in each row, except the 14 October measles figure (IFRC) and the monthly dengue figures (DGHS, via The Daily Star and Prothom Alo). DGHS counts &#8220;measles deaths&#8221; as deaths of confirmed cases plus deaths with measles-like symptoms. Yearly dengue deaths for 2019 to 2025 are from DGHS, via The Business Standard, bdnews24.com and The Daily Star. Dates are the end of the 24-hour reporting period. Where Devlens did not write a story for a day, the Read link goes to the outlet that reported the bulletin. Gaps between dates are days Devlens did not report the figures, not days with no deaths. Spotted an error? Email us through the <a href="/contact/">contact page</a>.</p>'
c+='<p class="trk-note">Last updated: 2 January 2027.</p>'
json.dump({"slug":"outbreak-tracker","title":"Measles and dengue tracker 2026","excerpt":"Measles and dengue in Bangladesh, 2026: daily DGHS death and case figures in one place, with charts, monthly totals and a source for every number.","content":c,"modified":"2027-01-01T08:50:00"},open('src/data/pages/outbreak-tracker.json','w'),ensure_ascii=False,indent=1)
print(len(c))
