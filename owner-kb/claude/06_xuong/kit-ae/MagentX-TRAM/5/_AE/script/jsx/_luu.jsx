$.evalFile("G:/Duc Viet/MagentX/TRAM/5/_AE/script/jsx/kit5.jsx");
(function () { try { app.beginSuppressDialogs(); app.project.save(); app.endSuppressDialogs(false); log("luu ok: " + app.project.file.fsName + " dirty=" + app.project.dirty); } catch (e) { log("ERROR " + e.toString()); } done("luu"); })();
