/* Lionsa shared source provenance registry; offline baseline, not a live check. */
(function(root){
  'use strict';
  const records = {
    brookhart:{name:"Brookhart (2013) — How to Create and Use Rubrics for Formative Assessment and Grading",url:"https://www.ascd.org/books/how-to-create-and-use-rubrics-for-formative-assessment-and-grading",kind:'Scholarly book',edition:'2013',scope:'Rubric design'},
    biggs:{name:"Biggs (1996) — Constructive alignment",url:"https://doi.org/10.1007/BF00138871",kind:'Peer-reviewed article',edition:'1996',scope:'Constructive alignment'},
    tai:{name:"Tai et al. (2018) — Developing evaluative judgement",url:"https://doi.org/10.1007/s10734-017-0220-3",kind:'Peer-reviewed article',edition:'2018',scope:'Evaluative judgement'},
    udl:{name:"CAST (2024) — UDL Guidelines 3.0",url:"https://udlguidelines.cast.org/",kind:'Framework owner guidance',edition:'UDL Guidelines 3.0 (2024)',scope:'Universal Design for Learning'},
    teqsa:{name:"TEQSA (2023) — Assessment reform for the age of artificial intelligence",url:"https://www.teqsa.gov.au/guides-resources/resources/corporate-publications/assessment-reform-age-artificial-intelligence",kind:'Sector regulator guidance',edition:'2023',scope:'Australia; assessment reform'},
    aias:{name:"Perkins et al. (2024) — AI Assessment Scale",url:"https://doi.org/10.53761/q3azde36",kind:'Peer-reviewed article',edition:'2024',scope:'AI Assessment Scale'},
    rev:{name:"Perkins, Roe & Furze (2024) — AI Assessment Scale revisited (preprint)",url:"https://arxiv.org/abs/2412.09029",kind:'Preprint',edition:'2024',scope:'Revised AI Assessment Scale; check local adoption'}
  };
  root.LionsaSourceRegistry = Object.freeze({schema:'lionsa-sources/1',records:Object.freeze(Object.fromEntries(Object.entries(records).map(([id,r])=>[id,Object.freeze({...r,lastVerified:null,currency:'Not live-verified'})])))});
})(globalThis);
