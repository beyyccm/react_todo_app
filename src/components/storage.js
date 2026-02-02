const KEY='react_todo_app_v1';
export const loadTodos=()=>{try{const r=localStorage.getItem(KEY);if(!r)return null;const p=JSON.parse(r);return Array.isArray(p)?p:null}catch{return null}};
export const saveTodos=(t)=>{try{localStorage.setItem(KEY,JSON.stringify(t))}catch{}}
