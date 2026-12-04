"use strict";
const router = require('express').Router();
const Prerrequisito = require('../models/Prerrequisito');
const Historial = require('../models/Historial');
const Asignatura = require('../models/Asignatura');
const User = require('../models/User');
const {verifyToken,verifyAdmin}=require('../middleware/auth');
const valid=id=>typeof id==='string' && /^[a-f0-9]{24}$/i.test(id);
const run=fn=>(req,res,next)=>Promise.resolve(fn(req,res)).catch(next);
const fail=(res,status,error)=>res.status(status).json({error});
const populate=q=>q.populate('idAsignatura').populate('idPrerrequisito');
router.get('/prerrequisitos',verifyToken,run(async(req,res)=>res.json(await populate(Prerrequisito.find()))));
router.get('/asignaturas/:idAsignatura/prerrequisitos',run(async(req,res)=>{
 const {idAsignatura}=req.params;
 if(!valid(idAsignatura))return fail(res,400,'ID inválido');
 if(!await Asignatura.exists({_id:idAsignatura}))return fail(res,404,'Asignatura no encontrada');
 res.json(await populate(Prerrequisito.find({idAsignatura})));
}));
router.post('/asignaturas/:idAsignatura/prerrequisitos',verifyToken,verifyAdmin,run(async(req,res)=>{
 let {idAsignatura}=req.params; let {idPrerrequisito}=req.body;
 if(![idAsignatura,idPrerrequisito].every(valid))return fail(res,400,'ID inválido');
 idAsignatura=idAsignatura.toLowerCase(); idPrerrequisito=idPrerrequisito.toLowerCase();
 if(idAsignatura===idPrerrequisito)return fail(res,400,'Una materia no puede requerirse a sí misma');
 if(await Asignatura.countDocuments({_id:{$in:[idAsignatura,idPrerrequisito]}})!==2)return fail(res,404,'Asignatura no encontrada');
 const rules=await Prerrequisito.find().lean();
 if(rules.some(r=>String(r.idAsignatura)===idAsignatura&&String(r.idPrerrequisito)===idPrerrequisito))return fail(res,409,'Relación duplicada');
 const pending=[idPrerrequisito],seen=new Set();
 while(pending.length){const id=pending.pop();if(id===idAsignatura)return fail(res,409,'La relación generaría un ciclo');if(seen.has(id))continue;seen.add(id);for(const r of rules)if(String(r.idAsignatura)===id)pending.push(String(r.idPrerrequisito));}
 const doc=await Prerrequisito.create({idAsignatura,idPrerrequisito});
 res.status(201).json(await populate(Prerrequisito.findById(doc._id)));
}));
router.delete('/prerrequisitos/:idAsignatura/:idPrerrequisito',verifyToken,verifyAdmin,run(async(req,res)=>{
 const {idAsignatura,idPrerrequisito}=req.params;
 if(![idAsignatura,idPrerrequisito].every(valid))return fail(res,400,'ID inválido');
 if(!await Prerrequisito.findOneAndDelete({idAsignatura,idPrerrequisito}))return fail(res,404,'Relación no encontrada');res.json({ok:true});
}));
async function access(req,res,read){const id=req.params.idUsuario;if(!valid(id)){fail(res,400,'ID inválido');return false;}if(String(req.userInfo._id)!==id.toLowerCase()&&!(read&&req.userInfo.tipoUsuario==='administrador')){fail(res,403,'Acceso denegado');return false;}if(!await User.exists({_id:id})){fail(res,404,'Usuario no encontrado');return false;}return true;}
router.get('/usuarios/:idUsuario/historial',verifyToken,run(async(req,res)=>{if(!await access(req,res,true))return;res.json(await Historial.find({idUsuario:req.params.idUsuario}).populate('idAsignatura'));}));
router.post('/usuarios/:idUsuario/historial',verifyToken,run(async(req,res)=>{if(!await access(req,res,false))return;const {idAsignatura}=req.body;if(!valid(idAsignatura))return fail(res,400,'ID inválido');if(!await Asignatura.exists({_id:idAsignatura}))return fail(res,404,'Asignatura no encontrada');const doc=await Historial.create({idUsuario:req.params.idUsuario,idAsignatura});res.status(201).json(await doc.populate('idAsignatura'));}));
router.delete('/usuarios/:idUsuario/historial/:idAsignatura',verifyToken,run(async(req,res)=>{if(!await access(req,res,false))return;const {idUsuario,idAsignatura}=req.params;if(!valid(idAsignatura))return fail(res,400,'ID inválido');if(!await Historial.findOneAndDelete({idUsuario,idAsignatura}))return fail(res,404,'Materia no registrada');res.json({ok:true});}));
module.exports=router;
