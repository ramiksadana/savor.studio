/* Savor Studio - site scripts */

var SCHEDULE = {
	0: [["9:00 am", "Slow Flow", "Corinne"], ["4:30 pm", "Sunday Restore", "Corinne"]],
	1: [["7:00 am", "Morning Mobility", "Lena"], ["12:15 pm", "Lunch Hour Strength", "Dev"], ["6:00 pm", "Kettlebell Fundamentals", "Dev"], ["7:30 pm", "Slow Flow", "Corinne"]],
	2: [["7:00 am", "Mat Pilates", "Yuki"], ["9:30 am", "Gentle Strength 55+", "Tom"], ["6:00 pm", "Strength & Conditioning", "Dev"], ["7:30 pm", "Yin & Restore", "Corinne"]],
	3: [["7:00 am", "Morning Mobility", "Lena"], ["12:15 pm", "Lunch Hour Strength", "Dev"], ["6:00 pm", "Mat Pilates", "Yuki"], ["7:30 pm", "Slow Flow", "Corinne"]],
	4: [["7:00 am", "Mat Pilates", "Yuki"], ["9:30 am", "Gentle Strength 55+", "Tom"], ["6:00 pm", "Kettlebell Fundamentals", "Dev"], ["7:30 pm", "Breath & Stretch", "Lena"]],
	5: [["7:00 am", "Morning Mobility", "Lena"], ["12:15 pm", "Lunch Hour Strength", "Dev"], ["5:30 pm", "Friday Flow", "Lena"]],
	6: [["8:30 am", "Strength & Conditioning", "Dev"], ["10:00 am", "Community Class (by donation)", "Lena"]]
};
var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function showToday() {
	var el = document.getElementById("today");
	if (!el) return;
	var d = new Date().getDay();
	var rows = SCHEDULE[d];
	var html = "<b>" + DAYS[d] + "</b><table>";
	for (var i = 0; i < rows.length; i++) {
		html += "<tr><td>" + rows[i][1] + "<br><span class=\"small\">with " + rows[i][2] + "</span></td><td class=\"r\">" + rows[i][0] + "</td></tr>";
	}
	html += "</table><p class=\"small\" style=\"margin:6px 0 0 0\"><a href=\"schedule.html\">Full weekly schedule &raquo;</a></p>";
	el.innerHTML = html;
}

/* inquiry form */
function setupForm() {
	var form = document.getElementById("inquiry");
	if (!form) return;
	form.setAttribute("novalidate", "novalidate");

	function rowOf(field) {
		var n = field;
		while (n && !(n.className && (" " + n.className + " ").indexOf(" row ") > -1)) n = n.parentNode;
		return n;
	}

	function check(field) {
		var row = rowOf(field);
		if (!row) return true;
		var ok = field.checkValidity();
		row.className = ok ? row.className.replace(/\s*bad/g, "") : (row.className.indexOf("bad") > -1 ? row.className : row.className + " bad");
		return ok;
	}

	var fields = form.querySelectorAll("input, select, textarea");
	for (var i = 0; i < fields.length; i++) {
		fields[i].addEventListener("blur", function () { if (this.value) check(this); });
		fields[i].addEventListener("change", function () { if ((" " + rowOf(this).className + " ").indexOf(" bad ") > -1) check(this); });
	}

	form.addEventListener("submit", function (e) {
		e.preventDefault();
		var first = null, allOk = true;
		for (var i = 0; i < fields.length; i++) {
			if (fields[i].type === "submit") continue;
			if (!check(fields[i])) { allOk = false; if (!first) first = fields[i]; }
		}
		if (!allOk) { first.focus(); return; }

		var btn = document.getElementById("send");
		btn.disabled = true;
		btn.value = "Sending...";
		var name = form.elements["first_name"].value;
		setTimeout(function () {
			try { sessionStorage.setItem("savor_name", name); } catch (err) {}
			window.location.href = "thanks.html";
		}, 1100);
	});
}

function thanksName() {
	var el = document.getElementById("thanks-name");
	if (!el) return;
	try {
		var n = sessionStorage.getItem("savor_name");
		if (n) el.textContent = ", " + n;
	} catch (err) {}
}

document.addEventListener("DOMContentLoaded", function () {
	showToday();
	setupForm();
	thanksName();
});
