const $form = document.querySelector("form");
const $ip = document.querySelector("#ip-address-value");
const $location = document.querySelector("#ip-address-location");
const $timezone = document.querySelector("#ip-address-timezone");
const $isp = document.querySelector("#ip-address-isp");

const API = "https://geo.ipify.org/api/v2/country,city?apiKey=";
const APIKey = "at_Kc9d9w70jEcyRq8XubcgC2MQF4Td4";

$form.addEventListener("submit", (e) => {
	e.preventDefault();
	const formdata = new FormData($form);
	const search = formdata.get("input");
	getIpInfo(search);
});

async function getIpInfo(ip) {
	const request = await fetch(`${API}${APIKey}&ipAddress=${ip}`);
	if (request.status == 404) {
		console.log("notfound");
		return;
	}
	const response = await request.json();

	$ip.textContent = response.ip;
	$location.textContent =
		response.location.region + ", " + response.location.country;
	$timezone.textContent = "UTC" + response.location.timezone;
	$isp.textContent = response.isp;
	const map = L.map("map").setView(
		[response.location.lat, response.location.lng],
		13,
	);
	const marker = L.marker([
		response.location.lat,
		response.location.lng,
	]).addTo(map);
}
