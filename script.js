/* ======================
SIMPAN PASIEN
====================== */

function simpanPasien(event){

event.preventDefault()

let pasien={

nik:document.getElementById("nik").value,
rm:document.getElementById("rm").value,
nama:document.getElementById("nama").value,
tempat:document.getElementById("tempat").value,
tgl:document.getElementById("tgl").value,
jk:document.getElementById("jk").value,
agama:document.getElementById("agama").value,
alamat:document.getElementById("alamat").value,
telp:document.getElementById("telp").value

}

let data=JSON.parse(localStorage.getItem("pasien")) || []

data.push(pasien)

localStorage.setItem("pasien",JSON.stringify(data))

alert("Data pasien berhasil disimpan")

document.querySelector("form").reset()

tampilPasien()

}



/* ======================
TAMPIL PASIEN
====================== */

function tampilPasien(){

let data=JSON.parse(localStorage.getItem("pasien")) || []

let tabel=document.getElementById("tabelPasien")

if(!tabel) return

tabel.innerHTML=""

data.forEach(function(p){

tabel.innerHTML+=`

<tr>

<td>${p.nik}</td>
<td>${p.rm}</td>
<td>${p.nama}</td>
<td>${p.tempat}</td>
<td>${p.tgl}</td>
<td>${p.jk}</td>
<td>${p.agama}</td>
<td>${p.telp}</td>

</tr>

`

})

}



/* ======================
LOAD PASIEN KE RINGKASAN
====================== */

function loadPasien(){

let data=JSON.parse(localStorage.getItem("pasien")) || []

let select=document.getElementById("pasienList")

if(!select) return

select.innerHTML=""

data.forEach(function(p){

let option=document.createElement("option")

option.value=p.nama
option.text=p.nama + " - RM: " + p.rm

select.appendChild(option)

})

}



/* ======================
SIMPAN RINGKASAN
====================== */

function simpanRingkasan(event){

event.preventDefault()

let ringkasan={

pasien:document.getElementById("pasienList").value,
diagnosaUtama:document.getElementById("diagnosaUtama").value,
diagnosaSekunder:document.getElementById("diagnosaSekunder").value,
tindakan:document.getElementById("tindakan").value,
alergi:document.getElementById("alergi").value,
tglMasuk:document.getElementById("tglMasuk").value,
tglKeluar:document.getElementById("tglKeluar").value,
dokter:document.getElementById("dokter").value

}

let data=JSON.parse(localStorage.getItem("ringkasan")) || []

data.push(ringkasan)

localStorage.setItem("ringkasan",JSON.stringify(data))

alert("Ringkasan berhasil disimpan")

}



/* ======================
LOAD HALAMAN
====================== */

window.onload=function(){

tampilPasien()
loadPasien()

}