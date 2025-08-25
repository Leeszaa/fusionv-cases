<template>
  <div class="mapContainer">
    <l-map
      ref="map"
      :zoom="zoom"
      :center="center"
      :crs="CUSTOM_CRS"
      :useGlobalLeaflet="false"
      :max-zoom="5"
      :min-zoom="0"
      :layers="['Irgendwas']"
    >
      <l-tile-layer
        url="https://www.gtamap.xyz/mapStyles/styleSatelite/{z}/{x}/{y}.jpg"
        layer-type="base"
        name="Satelite Map"
        attribution="© OpenStreetMap contributors"
        :minZoom="0"
        :maxZoom="8"
        :visible="true"
      ></l-tile-layer>
      <l-tile-layer
        url="https://www.gtamap.xyz/mapStyles/styleAtlas/{z}/{x}/{y}.jpg"
        layer-type="base"
        name="Atlas Map"
        attribution="© OpenStreetMap contributors"
        :minZoom="0"
        :maxZoom="5"
        :visible="false"
      ></l-tile-layer>
      <l-tile-layer
        url="https://www.gtamap.xyz/mapStyles/styleGrid/{z}/{x}/{y}.png"
        layer-type="base"
        name="Grid Map"
        attribution="© OpenStreetMap contributors"
        :minZoom="0"
        :maxZoom="5"
        :visible="false"
      ></l-tile-layer>
      <l-layer-group
        v-for="vehicle in vehicles"
        v-if="vehicles.length > 0"
        :key="vehicle.id"
        :name="vehicle.id"
        layer-type="overlay"
        ref="Irgendwas2"
      >
        <l-marker :lat-lng="[vehicle.pos.y, vehicle.pos.x]">
          <l-icon icon-url="../assets/police_car.png"> </l-icon>
        </l-marker>
      </l-layer-group>
      <l-control-layers :collapsed="false" />
    </l-map>
  </div>
</template>

<script setup lang="ts">
import 'leaflet/dist/leaflet.css';
import {
  LMap,
  LTileLayer,
  LMarker,
  LPolygon,
  LTooltip,
  LFeatureGroup,
  LControlLayers,
  LLayerGroup,
  LIcon,
} from '@vue-leaflet/vue-leaflet';
import { onMounted, ref, nextTick, onBeforeMount, onUnmounted } from 'vue';
import { storeToRefs } from 'pinia';
import { PointTuple } from 'leaflet';
import L, { CRS, Transformation, Projection } from 'leaflet';

import { apiService } from 'src/services/api.service';

const getWsUrl = (): string => {
  return 'https://www.gtamap.xyz/mapStyles/styleSatelite/{z}/{x}/{y}.jpg';
};

const center_x = 117.3;
const center_y = 172.8;
const scale_x = 0.02072;
const scale_y = 0.0205;

const vehicles = ref([]);

let vehicleDataInterval: number | any;

const CUSTOM_CRS = L.extend({}, L.CRS.Simple, {
  projection: L.Projection.LonLat,
  scale: function (zoom) {
    return Math.pow(2, zoom);
  },
  zoom: function (sc) {
    return Math.log(sc) / 0.6931471805599453;
  },
  distance: function (pos1, pos2) {
    var x_difference = pos2.lng - pos1.lng;
    var y_difference = pos2.lat - pos1.lat;
    return Math.sqrt(x_difference * x_difference + y_difference * y_difference);
  },
  transformation: new L.Transformation(scale_x, center_x, -scale_y, center_y),
  infinite: true,
});

onMounted(() => {
  vehicleDataInterval = setInterval(async () => {
    await apiService.getAllVehicles().then((response) => {
      if (response.data) {
        vehicles.value = response.data.data;
        console.log(vehicles.value);
      }
    });
  }, 1000);
});

onUnmounted(() => {
  if (vehicleDataInterval) {
    clearInterval(vehicleDataInterval);
  }
});

const zoom = ref(5);
const center = ref<PointTuple>([117.3, 172.8]);
const map = ref<typeof LMap>();
const fg = ref<typeof LFeatureGroup | null>(null);
</script>

<style>
.mapContainer {
  height: 100%;
  width: 100%;
}

.leaflet-div-icon {
  background: steelblue;
  color: rgba(255, 255, 255, 0.5);
  border-radius: 80%;
  font-weight: bold;
  font-size: large;
  text-align: center;
  line-height: 21px;
}
</style>
