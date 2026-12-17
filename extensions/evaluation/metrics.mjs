const labels = new Set(['positive','negative']);
const divide = (n,d) => d===0 ? null : n/d;
export function evaluate(rows) {
  if (!Array.isArray(rows) || rows.length<1 || rows.length>200) throw new Error('Provide between 1 and 200 examples.');
  let tp=0,tn=0,fp=0,fn=0;
  for(const row of rows){
    if(!row||typeof row.text!=='string'||!row.text.trim()||row.text.length>500||!labels.has(row.actual)||!labels.has(row.predicted))throw new Error('Each example needs text and valid binary labels.');
    if(row.actual==='positive'){if(row.predicted==='positive')tp++;else fn++}else if(row.predicted==='positive')fp++;else tn++;
  }
  const precision=divide(tp,tp+fp),recall=divide(tp,tp+fn);
  return {total:rows.length,tp,tn,fp,fn,accuracy:(tp+tn)/rows.length,precision,recall,f1:divide(2*tp,2*tp+fp+fn)};
}
export const sample=[
 {text:'I enjoyed the lesson.',actual:'positive',predicted:'positive'},
 {text:'The package arrived damaged.',actual:'negative',predicted:'negative'},
 {text:'Not as good as expected.',actual:'negative',predicted:'positive'},
 {text:'The service was excellent.',actual:'positive',predicted:'positive'},
 {text:'I dislike the new layout.',actual:'negative',predicted:'negative'},
 {text:'It is better than before.',actual:'positive',predicted:'negative'}
];
