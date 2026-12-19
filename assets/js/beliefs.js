(function(){ const items=[
  ['The Holy Bible','66 books, the inspired, authoritative and infallible Word of God.','2 Timothy 3:16\u201317'],
  ['The Godhead','Three persons in one \u2014 the Father, the Son and the Holy Spirit.','2 Corinthians 13:14'],
  ['Repentance','Turning to God from sin, with a changed heart and life.','Acts 3:19'],
  ['New birth','Justification and regeneration \u2014 being born again by God.','John 3:3'],
  ['Restitution','Making right, where possible, the wrongs we have done.','Luke 19:8\u20139'],
  ['Holiness','Sanctification \u2014 a life set apart for God.','1 Thessalonians 4:3'],
  ['Baptism of the Holy Spirit','With the evidence of speaking in tongues and spiritual gifts.','Mark 16:17\u201318'],
  ['Water baptism','By immersion, as a public declaration of faith.','Acts 8:38\u201339'],
  ['Divine healing','God still heals the sick today.','Isaiah 53:5'],
  ['The second coming','Jesus will return, as literal and visible as His ascension.','Acts 1:9\u201311'],
  ['Heaven and hell','Both are real and eternal.','Revelation 14:1\u201311'],
  ['The Lord\u2019s Supper','Observed by all believers in remembrance of Christ.','1 Corinthians 11:23\u201328'],
  ['Tithing','A command and a blessing for every believer.','Malachi 3:7\u201310'],
];
  document.getElementById('beliefs').innerHTML=items.map((b,i)=>`<div class="card reveal"><div class="who">${String(i+1).padStart(2,'0')}</div><h3 style="font-size:1.15rem">${b[0]}</h3><p style="margin:6px 0 10px">${b[1]}</p><div class="who" style="color:var(--gold-deep)">${b[2]}</div></div>`).join('');
  window.WLBC.observeReveals();
})();
