import {initializeApp} from "firebase/app";
import {getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut,onAuthStateChanged,sendPasswordResetEmail} from "firebase/auth";
import {getFirestore,doc,getDoc,setDoc,updateDoc,deleteDoc,collection,getDocs,addDoc,collectionGroup} from "firebase/firestore";

var auth,db;
function kids(uid){return collection(db,"users",uid,"kids")}
function who(u){return {uid:u.uid,email:u.email}}
function withId(d){var o=d.data();o.id=d.id;return o}

window.FirebaseCloud={
 init:function(cfg){var app=initializeApp(cfg);auth=getAuth(app);db=getFirestore(app);return true},
 onAuth:function(cb){return onAuthStateChanged(auth,function(u){cb(u?who(u):null)})},
 signUp:async function(email,pw){
  var c=await createUserWithEmailAndPassword(auth,email,pw);
  await setDoc(doc(db,"users",c.user.uid),{email:email,createdAt:Date.now(),lastLogin:Date.now()});
  return who(c.user)},
 signIn:async function(email,pw){
  var c=await signInWithEmailAndPassword(auth,email,pw);
  try{await setDoc(doc(db,"users",c.user.uid),{email:email,lastLogin:Date.now()},{merge:true})}catch(e){}
  return who(c.user)},
 signOut:function(){return signOut(auth)},
 resetPw:function(email){return sendPasswordResetEmail(auth,email)},
 listKids:async function(uid){var s=await getDocs(kids(uid));return s.docs.map(withId)},
 createKid:async function(uid,p){
  var r=await addDoc(kids(uid),Object.assign({uid:uid,xp:0,done:{},createdAt:Date.now(),lastActive:Date.now()},p));return r.id},
 saveKid:function(uid,id,patch){return setDoc(doc(db,"users",uid,"kids",id),patch,{merge:true})},
 deleteKid:function(uid,id){return deleteDoc(doc(db,"users",uid,"kids",id))},
 siteConfig:async function(){var s=await getDoc(doc(db,"config","site"));return s.exists()?s.data():{}},
 admin:{
  isAdmin:async function(uid){var s=await getDoc(doc(db,"admins",uid));return s.exists()},
  listKids:async function(){var s=await getDocs(collectionGroup(db,"kids"));return s.docs.map(withId)},
  listUsers:async function(){var s=await getDocs(collection(db,"users"));return s.docs.map(withId)},
  setConfig:function(c){return setDoc(doc(db,"config","site"),c,{merge:true})},
  updateKid:function(uid,id,patch){return updateDoc(doc(db,"users",uid,"kids",id),patch)},
  deleteKid:function(uid,id){return deleteDoc(doc(db,"users",uid,"kids",id))}
 }
};
