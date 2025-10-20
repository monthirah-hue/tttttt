var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_LU_CMI_2567_1 = new ol.format.GeoJSON();
var features_LU_CMI_2567_1 = format_LU_CMI_2567_1.readFeatures(json_LU_CMI_2567_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LU_CMI_2567_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LU_CMI_2567_1.addFeatures(features_LU_CMI_2567_1);
var lyr_LU_CMI_2567_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LU_CMI_2567_1, 
                style: style_LU_CMI_2567_1,
                popuplayertitle: 'LU_CMI_2567',
                interactive: true,
                title: '<img src="styles/legend/LU_CMI_2567_1.png" /> LU_CMI_2567'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_LU_CMI_2567_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_LU_CMI_2567_1];
lyr_LU_CMI_2567_1.set('fieldAliases', {'LU_ID_L1': 'LU_ID_L1', 'LU_ID_L2': 'LU_ID_L2', 'LU_ID_L3': 'LU_ID_L3', 'LU_CODE': 'LU_CODE', 'LU_DES_TH': 'LU_DES_TH', 'LU_DES_EN': 'LU_DES_EN', 'LUL1_CODE': 'LUL1_CODE', 'LUL2_CODE': 'LUL2_CODE', 'LU_DES': 'LU_DES', 'Area_Sqm': 'Area_Sqm', 'Area_Rai': 'Area_Rai', });
lyr_LU_CMI_2567_1.set('fieldImages', {'LU_ID_L1': '', 'LU_ID_L2': '', 'LU_ID_L3': '', 'LU_CODE': '', 'LU_DES_TH': '', 'LU_DES_EN': '', 'LUL1_CODE': '', 'LUL2_CODE': '', 'LU_DES': '', 'Area_Sqm': '', 'Area_Rai': '', });
lyr_LU_CMI_2567_1.set('fieldLabels', {'LU_ID_L1': 'no label', 'LU_ID_L2': 'no label', 'LU_ID_L3': 'no label', 'LU_CODE': 'no label', 'LU_DES_TH': 'no label', 'LU_DES_EN': 'no label', 'LUL1_CODE': 'no label', 'LUL2_CODE': 'no label', 'LU_DES': 'no label', 'Area_Sqm': 'no label', 'Area_Rai': 'no label', });
lyr_LU_CMI_2567_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});