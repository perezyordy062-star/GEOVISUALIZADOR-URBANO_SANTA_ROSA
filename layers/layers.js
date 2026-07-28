ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32717").setExtent([614184.326113, 9616438.852639, 617097.200134, 9619984.380307]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_delimitacion_2 = new ol.format.GeoJSON();
var features_delimitacion_2 = format_delimitacion_2.readFeatures(json_delimitacion_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32717'});
var jsonSource_delimitacion_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_delimitacion_2.addFeatures(features_delimitacion_2);
var lyr_delimitacion_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_delimitacion_2, 
                style: style_delimitacion_2,
                popuplayertitle: 'delimitacion',
                interactive: true,
                title: '<img src="styles/legend/delimitacion_2.png" /> delimitacion'
            });
var format_lotes_urbanos_3 = new ol.format.GeoJSON();
var features_lotes_urbanos_3 = format_lotes_urbanos_3.readFeatures(json_lotes_urbanos_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32717'});
var jsonSource_lotes_urbanos_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_lotes_urbanos_3.addFeatures(features_lotes_urbanos_3);
var lyr_lotes_urbanos_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_lotes_urbanos_3, 
                style: style_lotes_urbanos_3,
                popuplayertitle: 'lotes_urbanos',
                interactive: true,
                title: '<img src="styles/legend/lotes_urbanos_3.png" /> lotes_urbanos'
            });
var format_red_vial_4 = new ol.format.GeoJSON();
var features_red_vial_4 = format_red_vial_4.readFeatures(json_red_vial_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32717'});
var jsonSource_red_vial_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_red_vial_4.addFeatures(features_red_vial_4);
var lyr_red_vial_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_red_vial_4, 
                style: style_red_vial_4,
                popuplayertitle: 'red_vial',
                interactive: true,
                title: '<img src="styles/legend/red_vial_4.png" /> red_vial'
            });
var format_serviciosfunerarios_5 = new ol.format.GeoJSON();
var features_serviciosfunerarios_5 = format_serviciosfunerarios_5.readFeatures(json_serviciosfunerarios_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32717'});
var jsonSource_serviciosfunerarios_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_serviciosfunerarios_5.addFeatures(features_serviciosfunerarios_5);
var lyr_serviciosfunerarios_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_serviciosfunerarios_5, 
                style: style_serviciosfunerarios_5,
                popuplayertitle: 'servicios funerarios',
                interactive: true,
                title: '<img src="styles/legend/serviciosfunerarios_5.png" /> servicios funerarios'
            });
var format_religioso_6 = new ol.format.GeoJSON();
var features_religioso_6 = format_religioso_6.readFeatures(json_religioso_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32717'});
var jsonSource_religioso_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_religioso_6.addFeatures(features_religioso_6);
var lyr_religioso_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_religioso_6, 
                style: style_religioso_6,
                popuplayertitle: 'religioso',
                interactive: true,
                title: '<img src="styles/legend/religioso_6.png" /> religioso'
            });
var format_residencial_7 = new ol.format.GeoJSON();
var features_residencial_7 = format_residencial_7.readFeatures(json_residencial_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32717'});
var jsonSource_residencial_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_residencial_7.addFeatures(features_residencial_7);
var lyr_residencial_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_residencial_7, 
                style: style_residencial_7,
                popuplayertitle: 'residencial',
                interactive: true,
                title: '<img src="styles/legend/residencial_7.png" /> residencial'
            });
var format_comercial_8 = new ol.format.GeoJSON();
var features_comercial_8 = format_comercial_8.readFeatures(json_comercial_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32717'});
var jsonSource_comercial_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_comercial_8.addFeatures(features_comercial_8);
var lyr_comercial_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_comercial_8, 
                style: style_comercial_8,
                popuplayertitle: 'comercial',
                interactive: true,
                title: '<img src="styles/legend/comercial_8.png" /> comercial'
            });
var format_educacion_9 = new ol.format.GeoJSON();
var features_educacion_9 = format_educacion_9.readFeatures(json_educacion_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32717'});
var jsonSource_educacion_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_educacion_9.addFeatures(features_educacion_9);
var lyr_educacion_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_educacion_9, 
                style: style_educacion_9,
                popuplayertitle: 'educacion',
                interactive: true,
                title: '<img src="styles/legend/educacion_9.png" /> educacion'
            });
var format_salud_10 = new ol.format.GeoJSON();
var features_salud_10 = format_salud_10.readFeatures(json_salud_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32717'});
var jsonSource_salud_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_salud_10.addFeatures(features_salud_10);
var lyr_salud_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_salud_10, 
                style: style_salud_10,
                popuplayertitle: 'salud',
                interactive: true,
                title: '<img src="styles/legend/salud_10.png" /> salud'
            });
var format_areas_verdes_11 = new ol.format.GeoJSON();
var features_areas_verdes_11 = format_areas_verdes_11.readFeatures(json_areas_verdes_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32717'});
var jsonSource_areas_verdes_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_areas_verdes_11.addFeatures(features_areas_verdes_11);
var lyr_areas_verdes_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_areas_verdes_11, 
                style: style_areas_verdes_11,
                popuplayertitle: 'areas_verdes',
                interactive: true,
                title: '<img src="styles/legend/areas_verdes_11.png" /> areas_verdes'
            });
var format_parcelas_12 = new ol.format.GeoJSON();
var features_parcelas_12 = format_parcelas_12.readFeatures(json_parcelas_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32717'});
var jsonSource_parcelas_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_parcelas_12.addFeatures(features_parcelas_12);
var lyr_parcelas_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_parcelas_12, 
                style: style_parcelas_12,
                popuplayertitle: 'parcelas',
                interactive: true,
                title: '<img src="styles/legend/parcelas_12.png" /> parcelas'
            });
var format_hidrografia_13 = new ol.format.GeoJSON();
var features_hidrografia_13 = format_hidrografia_13.readFeatures(json_hidrografia_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32717'});
var jsonSource_hidrografia_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_hidrografia_13.addFeatures(features_hidrografia_13);
var lyr_hidrografia_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_hidrografia_13, 
                style: style_hidrografia_13,
                popuplayertitle: 'hidrografia',
                interactive: true,
                title: '<img src="styles/legend/hidrografia_13.png" /> hidrografia'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_delimitacion_2.setVisible(true);lyr_lotes_urbanos_3.setVisible(true);lyr_red_vial_4.setVisible(true);lyr_serviciosfunerarios_5.setVisible(true);lyr_religioso_6.setVisible(true);lyr_residencial_7.setVisible(true);lyr_comercial_8.setVisible(true);lyr_educacion_9.setVisible(true);lyr_salud_10.setVisible(true);lyr_areas_verdes_11.setVisible(true);lyr_parcelas_12.setVisible(true);lyr_hidrografia_13.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GoogleSatellite_1,lyr_delimitacion_2,lyr_lotes_urbanos_3,lyr_red_vial_4,lyr_serviciosfunerarios_5,lyr_religioso_6,lyr_residencial_7,lyr_comercial_8,lyr_educacion_9,lyr_salud_10,lyr_areas_verdes_11,lyr_parcelas_12,lyr_hidrografia_13];
lyr_delimitacion_2.set('fieldAliases', {'fid': 'fid', });
lyr_lotes_urbanos_3.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'man': 'man', 'fcode': 'fcode', 'anio': 'anio', 'fuente': 'fuente', 'id_lote': 'id_lote', 'manzana': 'manzana', 'uso': 'uso', 'n_habitantes': 'n_habitantes', 'area_m2': 'area_m2', });
lyr_red_vial_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'fcode': 'fcode', 'parroquia': 'parroquia', 'nom_par': 'nom_par', 'tipo_eje': 'tipo_eje', 'nom_eje': 'nom_eje', 'cod_tip_ej': 'cod_tip_ej', 'fuente': 'fuente', 'anio': 'anio', 'valida': 'valida', 'nombre': 'nombre', 'tipo_via': 'tipo_via', 'ancho_m': 'ancho_m', 'sentido': 'sentido', });
lyr_serviciosfunerarios_5.set('fieldAliases', {'fid': 'fid', });
lyr_religioso_6.set('fieldAliases', {'fid': 'fid', });
lyr_residencial_7.set('fieldAliases', {'fid': 'fid', 'id': 'id', });
lyr_comercial_8.set('fieldAliases', {'fid': 'fid', 'id': 'id', });
lyr_educacion_9.set('fieldAliases', {'fid': 'fid', });
lyr_salud_10.set('fieldAliases', {'fid': 'fid', });
lyr_areas_verdes_11.set('fieldAliases', {'fid': 'fid', 'nombre': 'nombre', 'tipo': 'tipo', 'estado': 'estado', 'area_m2': 'area_m2', });
lyr_parcelas_12.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'man': 'man', 'fcode': 'fcode', 'anio': 'anio', 'fuente': 'fuente', 'cod_predio': 'cod_predio', 'uso_suelo': 'uso_suelo', 'area_m2': 'area_m2', 'valor_m2': 'valor_m2', 'cota_msnm': 'cota_msnm', });
lyr_hidrografia_13.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'waterway': 'waterway', 'wikidata': 'wikidata', 'name': 'name', 'nombre': 'nombre', 'tipo': 'tipo', 'cota_msnm': 'cota_msnm', 'caudal_m3s': 'caudal_m3s', });
lyr_delimitacion_2.set('fieldImages', {'fid': 'TextEdit', });
lyr_lotes_urbanos_3.set('fieldImages', {'fid': '', 'id': '', 'man': '', 'fcode': '', 'anio': '', 'fuente': '', 'id_lote': '', 'manzana': '', 'uso': '', 'n_habitantes': '', 'area_m2': '', });
lyr_red_vial_4.set('fieldImages', {'fid': '', 'id': '', 'fcode': '', 'parroquia': '', 'nom_par': '', 'tipo_eje': '', 'nom_eje': '', 'cod_tip_ej': '', 'fuente': '', 'anio': '', 'valida': '', 'nombre': '', 'tipo_via': '', 'ancho_m': '', 'sentido': '', });
lyr_serviciosfunerarios_5.set('fieldImages', {'fid': '', });
lyr_religioso_6.set('fieldImages', {'fid': 'TextEdit', });
lyr_residencial_7.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', });
lyr_comercial_8.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', });
lyr_educacion_9.set('fieldImages', {'fid': 'TextEdit', });
lyr_salud_10.set('fieldImages', {'fid': 'TextEdit', });
lyr_areas_verdes_11.set('fieldImages', {'fid': 'TextEdit', 'nombre': 'TextEdit', 'tipo': 'TextEdit', 'estado': 'TextEdit', 'area_m2': 'TextEdit', });
lyr_parcelas_12.set('fieldImages', {'fid': '', 'id': '', 'man': '', 'fcode': '', 'anio': '', 'fuente': '', 'cod_predio': '', 'uso_suelo': '', 'area_m2': '', 'valor_m2': '', 'cota_msnm': '', });
lyr_hidrografia_13.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'waterway': '', 'wikidata': '', 'name': '', 'nombre': '', 'tipo': '', 'cota_msnm': '', 'caudal_m3s': '', });
lyr_delimitacion_2.set('fieldLabels', {'fid': 'no label', });
lyr_lotes_urbanos_3.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'man': 'no label', 'fcode': 'no label', 'anio': 'no label', 'fuente': 'no label', 'id_lote': 'no label', 'manzana': 'no label', 'uso': 'no label', 'n_habitantes': 'no label', 'area_m2': 'no label', });
lyr_red_vial_4.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'fcode': 'no label', 'parroquia': 'inline label - always visible', 'nom_par': 'no label', 'tipo_eje': 'no label', 'nom_eje': 'no label', 'cod_tip_ej': 'no label', 'fuente': 'no label', 'anio': 'no label', 'valida': 'no label', 'nombre': 'inline label - always visible', 'tipo_via': 'inline label - always visible', 'ancho_m': 'header label - visible with data', 'sentido': 'no label', });
lyr_serviciosfunerarios_5.set('fieldLabels', {'fid': 'no label', });
lyr_religioso_6.set('fieldLabels', {'fid': 'no label', });
lyr_residencial_7.set('fieldLabels', {'fid': 'no label', 'id': 'no label', });
lyr_comercial_8.set('fieldLabels', {'fid': 'no label', 'id': 'no label', });
lyr_educacion_9.set('fieldLabels', {'fid': 'no label', });
lyr_salud_10.set('fieldLabels', {'fid': 'no label', });
lyr_areas_verdes_11.set('fieldLabels', {'fid': 'hidden field', 'nombre': 'inline label - always visible', 'tipo': 'inline label - always visible', 'estado': 'no label', 'area_m2': 'header label - visible with data', });
lyr_parcelas_12.set('fieldLabels', {'fid': 'no label', 'id': 'inline label - always visible', 'man': 'inline label - always visible', 'fcode': 'inline label - always visible', 'anio': 'no label', 'fuente': 'no label', 'cod_predio': 'no label', 'uso_suelo': 'inline label - visible with data', 'area_m2': 'inline label - visible with data', 'valor_m2': 'inline label - visible with data', 'cota_msnm': 'inline label - visible with data', });
lyr_hidrografia_13.set('fieldLabels', {'fid': 'hidden field', 'full_id': 'hidden field', 'osm_id': 'hidden field', 'osm_type': 'hidden field', 'waterway': 'no label', 'wikidata': 'no label', 'name': 'no label', 'nombre': 'header label - always visible', 'tipo': 'inline label - visible with data', 'cota_msnm': 'inline label - visible with data', 'caudal_m3s': 'inline label - visible with data', });
lyr_hidrografia_13.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});