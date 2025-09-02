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
var format_MutationdactivitsEnseignes_1 = new ol.format.GeoJSON();
var features_MutationdactivitsEnseignes_1 = format_MutationdactivitsEnseignes_1.readFeatures(json_MutationdactivitsEnseignes_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MutationdactivitsEnseignes_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MutationdactivitsEnseignes_1.addFeatures(features_MutationdactivitsEnseignes_1);
var lyr_MutationdactivitsEnseignes_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MutationdactivitsEnseignes_1, 
                style: style_MutationdactivitsEnseignes_1,
                popuplayertitle: 'Mutation d\'activités/Enseignes',
                interactive: true,
    title: 'Mutation d\'activités/Enseignes<br />\
    <img src="styles/legend/MutationdactivitsEnseignes_1_0.png" /> Nouveau<br />\
    <img src="styles/legend/MutationdactivitsEnseignes_1_1.png" /> Changement d\'acitvité/enseigne<br />' });
var format_Locauxvacantsentravaux_2 = new ol.format.GeoJSON();
var features_Locauxvacantsentravaux_2 = format_Locauxvacantsentravaux_2.readFeatures(json_Locauxvacantsentravaux_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Locauxvacantsentravaux_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Locauxvacantsentravaux_2.addFeatures(features_Locauxvacantsentravaux_2);
var lyr_Locauxvacantsentravaux_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Locauxvacantsentravaux_2, 
                style: style_Locauxvacantsentravaux_2,
                popuplayertitle: 'Locaux vacants & en travaux',
                interactive: true,
    title: 'Locaux vacants & en travaux<br />\
    <img src="styles/legend/Locauxvacantsentravaux_2_0.png" /> Locaux en travaux<br />\
    <img src="styles/legend/Locauxvacantsentravaux_2_1.png" /> Locaux vacants<br />' });
var format_EmplacementN2_3 = new ol.format.GeoJSON();
var features_EmplacementN2_3 = format_EmplacementN2_3.readFeatures(json_EmplacementN2_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EmplacementN2_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EmplacementN2_3.addFeatures(features_EmplacementN2_3);
var lyr_EmplacementN2_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EmplacementN2_3, 
                style: style_EmplacementN2_3,
                popuplayertitle: 'Emplacement N°2',
                interactive: true,
    title: 'Emplacement N°2<br />\
    <img src="styles/legend/EmplacementN2_3_0.png" /> <br />' });
var format_EmplacementN1_4 = new ol.format.GeoJSON();
var features_EmplacementN1_4 = format_EmplacementN1_4.readFeatures(json_EmplacementN1_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EmplacementN1_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EmplacementN1_4.addFeatures(features_EmplacementN1_4);
var lyr_EmplacementN1_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EmplacementN1_4, 
                style: style_EmplacementN1_4,
                popuplayertitle: 'Emplacement N°1',
                interactive: true,
    title: 'Emplacement N°1<br />\
    <img src="styles/legend/EmplacementN1_4_0.png" /> <br />' });
var format_EnseignesNationales_5 = new ol.format.GeoJSON();
var features_EnseignesNationales_5 = format_EnseignesNationales_5.readFeatures(json_EnseignesNationales_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EnseignesNationales_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EnseignesNationales_5.addFeatures(features_EnseignesNationales_5);
var lyr_EnseignesNationales_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EnseignesNationales_5, 
                style: style_EnseignesNationales_5,
                popuplayertitle: 'Enseignes Nationales',
                interactive: true,
    title: 'Enseignes Nationales<br />\
    <img src="styles/legend/EnseignesNationales_5_0.png" /> Locale<br />\
    <img src="styles/legend/EnseignesNationales_5_1.png" /> Nationale<br />' });
var format_Notedesdevantures_6 = new ol.format.GeoJSON();
var features_Notedesdevantures_6 = format_Notedesdevantures_6.readFeatures(json_Notedesdevantures_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Notedesdevantures_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Notedesdevantures_6.addFeatures(features_Notedesdevantures_6);
var lyr_Notedesdevantures_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Notedesdevantures_6, 
                style: style_Notedesdevantures_6,
                popuplayertitle: 'Note des devantures',
                interactive: true,
    title: 'Note des devantures<br />\
    <img src="styles/legend/Notedesdevantures_6_0.png" /> 2 - 3<br />\
    <img src="styles/legend/Notedesdevantures_6_1.png" /> 5 - 6<br />\
    <img src="styles/legend/Notedesdevantures_6_2.png" /> 8 - 9<br />\
    <img src="styles/legend/Notedesdevantures_6_3.png" /> 10 - 11<br />\
    <img src="styles/legend/Notedesdevantures_6_4.png" /> 12 - 13<br />\
    <img src="styles/legend/Notedesdevantures_6_5.png" /> 15 - 16<br />\
    <img src="styles/legend/Notedesdevantures_6_6.png" /> 18 - 19<br />' });
var format_Coeur_du_var_2025__catgoriesdactivits_7 = new ol.format.GeoJSON();
var features_Coeur_du_var_2025__catgoriesdactivits_7 = format_Coeur_du_var_2025__catgoriesdactivits_7.readFeatures(json_Coeur_du_var_2025__catgoriesdactivits_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Coeur_du_var_2025__catgoriesdactivits_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Coeur_du_var_2025__catgoriesdactivits_7.addFeatures(features_Coeur_du_var_2025__catgoriesdactivits_7);
var lyr_Coeur_du_var_2025__catgoriesdactivits_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Coeur_du_var_2025__catgoriesdactivits_7, 
                style: style_Coeur_du_var_2025__catgoriesdactivits_7,
                popuplayertitle: 'Coeur_du_var_2025__catégories d\'activités',
                interactive: true,
    title: 'Coeur_du_var_2025__catégories d\'activités<br />\
    <img src="styles/legend/Coeur_du_var_2025__catgoriesdactivits_7_0.png" /> Alimentaire<br />\
    <img src="styles/legend/Coeur_du_var_2025__catgoriesdactivits_7_1.png" /> Culture loisirs santé<br />\
    <img src="styles/legend/Coeur_du_var_2025__catgoriesdactivits_7_2.png" /> Equip. de la maison<br />\
    <img src="styles/legend/Coeur_du_var_2025__catgoriesdactivits_7_3.png" /> Equip. de la personne<br />\
    <img src="styles/legend/Coeur_du_var_2025__catgoriesdactivits_7_4.png" /> Grand commerce<br />\
    <img src="styles/legend/Coeur_du_var_2025__catgoriesdactivits_7_5.png" /> Hôtellerie restauration<br />\
    <img src="styles/legend/Coeur_du_var_2025__catgoriesdactivits_7_6.png" /> Services entreprises<br />\
    <img src="styles/legend/Coeur_du_var_2025__catgoriesdactivits_7_7.png" /> Services non commerciaux<br />\
    <img src="styles/legend/Coeur_du_var_2025__catgoriesdactivits_7_8.png" /> Services personnels<br />\
    <img src="styles/legend/Coeur_du_var_2025__catgoriesdactivits_7_9.png" /> Véhicules<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_MutationdactivitsEnseignes_1.setVisible(false);lyr_Locauxvacantsentravaux_2.setVisible(false);lyr_EmplacementN2_3.setVisible(false);lyr_EmplacementN1_4.setVisible(false);lyr_EnseignesNationales_5.setVisible(false);lyr_Notedesdevantures_6.setVisible(false);lyr_Coeur_du_var_2025__catgoriesdactivits_7.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_MutationdactivitsEnseignes_1,lyr_Locauxvacantsentravaux_2,lyr_EmplacementN2_3,lyr_EmplacementN1_4,lyr_EnseignesNationales_5,lyr_Notedesdevantures_6,lyr_Coeur_du_var_2025__catgoriesdactivits_7];
lyr_MutationdactivitsEnseignes_1.set('fieldAliases', {'fid': 'fid', 'Surface qfield': 'Surface qfield', 'ROWID_ID': 'ROWID_ID', 'ID': 'ID', 'IDENTIFICA': 'IDENTIFICA', 'Ordre': 'Ordre', 'Etablissem': 'Etablissem', 'Numero': 'Numero', 'Adresse': 'Adresse', 'Activite': 'Activite', 'EN': 'EN', 'Surface': 'Surface', 'Note 2025': 'Note 2025', 'Emp': 'Emp', 'DateTerrai': 'DateTerrai', 'Mod2014': 'Mod2014', 'Code2014': 'Code2014', 'Mod2015': 'Mod2015', 'Code2015': 'Code2015', 'Mod2016': 'Mod2016', 'Code2016': 'Code2016', 'Mod2017': 'Mod2017', 'Code2017': 'Code2017', 'Mod2018': 'Mod2018', 'Code2018': 'Code2018', 'Mod2019': 'Mod2019', 'Code2019': 'Code2019', 'Mod2020': 'Mod2020', 'Code2020': 'Code2020', 'Mod2025': 'Mod2025', 'Code2025': 'Code2025', 'Ville': 'Ville', 'catégorie': 'catégorie', });
lyr_Locauxvacantsentravaux_2.set('fieldAliases', {'fid': 'fid', 'Surface qfield': 'Surface qfield', 'ROWID_ID': 'ROWID_ID', 'ID': 'ID', 'IDENTIFICA': 'IDENTIFICA', 'Ordre': 'Ordre', 'Etablissem': 'Etablissem', 'Numero': 'Numero', 'Adresse': 'Adresse', 'Activite': 'Activite', 'EN': 'EN', 'Surface': 'Surface', 'Note 2025': 'Note 2025', 'Emp': 'Emp', 'DateTerrai': 'DateTerrai', 'Mod2014': 'Mod2014', 'Code2014': 'Code2014', 'Mod2015': 'Mod2015', 'Code2015': 'Code2015', 'Mod2016': 'Mod2016', 'Code2016': 'Code2016', 'Mod2017': 'Mod2017', 'Code2017': 'Code2017', 'Mod2018': 'Mod2018', 'Code2018': 'Code2018', 'Mod2019': 'Mod2019', 'Code2019': 'Code2019', 'Mod2020': 'Mod2020', 'Code2020': 'Code2020', 'Mod2025': 'Mod2025', 'Code2025': 'Code2025', 'Ville': 'Ville', 'catégorie': 'catégorie', 'Export pdf': 'Export pdf', });
lyr_EmplacementN2_3.set('fieldAliases', {'fid': 'fid', 'Surface qfield': 'Surface qfield', 'ROWID_ID': 'ROWID_ID', 'ID': 'ID', 'IDENTIFICA': 'IDENTIFICA', 'Ordre': 'Ordre', 'Etablissem': 'Etablissem', 'Numero': 'Numero', 'Adresse': 'Adresse', 'Activite': 'Activite', 'EN': 'EN', 'Surface': 'Surface', 'Note 2025': 'Note 2025', 'Emp': 'Emp', 'DateTerrai': 'DateTerrai', 'Mod2014': 'Mod2014', 'Code2014': 'Code2014', 'Mod2015': 'Mod2015', 'Code2015': 'Code2015', 'Mod2016': 'Mod2016', 'Code2016': 'Code2016', 'Mod2017': 'Mod2017', 'Code2017': 'Code2017', 'Mod2018': 'Mod2018', 'Code2018': 'Code2018', 'Mod2019': 'Mod2019', 'Code2019': 'Code2019', 'Mod2020': 'Mod2020', 'Code2020': 'Code2020', 'Mod2025': 'Mod2025', 'Code2025': 'Code2025', 'Ville': 'Ville', 'catégorie': 'catégorie', });
lyr_EmplacementN1_4.set('fieldAliases', {'fid': 'fid', 'Surface qfield': 'Surface qfield', 'ROWID_ID': 'ROWID_ID', 'ID': 'ID', 'IDENTIFICA': 'IDENTIFICA', 'Ordre': 'Ordre', 'Etablissem': 'Etablissem', 'Numero': 'Numero', 'Adresse': 'Adresse', 'Activite': 'Activite', 'EN': 'EN', 'Surface': 'Surface', 'Note 2025': 'Note 2025', 'Emp': 'Emp', 'DateTerrai': 'DateTerrai', 'Mod2014': 'Mod2014', 'Code2014': 'Code2014', 'Mod2015': 'Mod2015', 'Code2015': 'Code2015', 'Mod2016': 'Mod2016', 'Code2016': 'Code2016', 'Mod2017': 'Mod2017', 'Code2017': 'Code2017', 'Mod2018': 'Mod2018', 'Code2018': 'Code2018', 'Mod2019': 'Mod2019', 'Code2019': 'Code2019', 'Mod2020': 'Mod2020', 'Code2020': 'Code2020', 'Mod2025': 'Mod2025', 'Code2025': 'Code2025', 'Ville': 'Ville', 'catégorie': 'catégorie', });
lyr_EnseignesNationales_5.set('fieldAliases', {'fid': 'fid', 'Surface qfield': 'Surface qfield', 'ROWID_ID': 'ROWID_ID', 'ID': 'ID', 'IDENTIFICA': 'IDENTIFICA', 'Ordre': 'Ordre', 'Etablissem': 'Etablissem', 'Numero': 'Numero', 'Adresse': 'Adresse', 'Activite': 'Activite', 'EN': 'EN', 'Surface': 'Surface', 'Note 2025': 'Note 2025', 'Emp': 'Emp', 'DateTerrai': 'DateTerrai', 'Mod2014': 'Mod2014', 'Code2014': 'Code2014', 'Mod2015': 'Mod2015', 'Code2015': 'Code2015', 'Mod2016': 'Mod2016', 'Code2016': 'Code2016', 'Mod2017': 'Mod2017', 'Code2017': 'Code2017', 'Mod2018': 'Mod2018', 'Code2018': 'Code2018', 'Mod2019': 'Mod2019', 'Code2019': 'Code2019', 'Mod2020': 'Mod2020', 'Code2020': 'Code2020', 'Mod2025': 'Mod2025', 'Code2025': 'Code2025', 'Ville': 'Ville', 'catégorie': 'catégorie', });
lyr_Notedesdevantures_6.set('fieldAliases', {'fid': 'fid', 'Surface qfield': 'Surface qfield', 'ROWID_ID': 'ROWID_ID', 'ID': 'ID', 'IDENTIFICA': 'IDENTIFICA', 'Ordre': 'Ordre', 'Etablissem': 'Etablissem', 'Numero': 'Numero', 'Adresse': 'Adresse', 'Activite': 'Activite', 'EN': 'EN', 'Surface': 'Surface', 'Note 2025': 'Note 2025', 'Emp': 'Emp', 'DateTerrai': 'DateTerrai', 'Mod2014': 'Mod2014', 'Code2014': 'Code2014', 'Mod2015': 'Mod2015', 'Code2015': 'Code2015', 'Mod2016': 'Mod2016', 'Code2016': 'Code2016', 'Mod2017': 'Mod2017', 'Code2017': 'Code2017', 'Mod2018': 'Mod2018', 'Code2018': 'Code2018', 'Mod2019': 'Mod2019', 'Code2019': 'Code2019', 'Mod2020': 'Mod2020', 'Code2020': 'Code2020', 'Mod2025': 'Mod2025', 'Code2025': 'Code2025', 'Ville': 'Ville', 'catégorie': 'catégorie', });
lyr_Coeur_du_var_2025__catgoriesdactivits_7.set('fieldAliases', {'fid': 'fid', 'Surface qfield': 'Surface qfield', 'ROWID_ID': 'ROWID_ID', 'ID': 'ID', 'IDENTIFICA': 'IDENTIFICA', 'Ordre': 'Ordre', 'Etablissem': 'Etablissem', 'Numero': 'Numero', 'Adresse': 'Adresse', 'Activite': 'Activite', 'EN': 'EN', 'Surface': 'Surface', 'Note 2025': 'Note 2025', 'Emp': 'Emp', 'DateTerrai': 'DateTerrai', 'Mod2014': 'Mod2014', 'Code2014': 'Code2014', 'Mod2015': 'Mod2015', 'Code2015': 'Code2015', 'Mod2016': 'Mod2016', 'Code2016': 'Code2016', 'Mod2017': 'Mod2017', 'Code2017': 'Code2017', 'Mod2018': 'Mod2018', 'Code2018': 'Code2018', 'Mod2019': 'Mod2019', 'Code2019': 'Code2019', 'Mod2020': 'Mod2020', 'Code2020': 'Code2020', 'Mod2025': 'Mod2025', 'Code2025': 'Code2025', 'Ville': 'Ville', 'catégorie': 'catégorie', 'Export pdf': 'Export pdf', });
lyr_MutationdactivitsEnseignes_1.set('fieldImages', {'fid': 'TextEdit', 'Surface qfield': 'Range', 'ROWID_ID': 'Range', 'ID': 'Range', 'IDENTIFICA': 'TextEdit', 'Ordre': 'Range', 'Etablissem': 'TextEdit', 'Numero': 'TextEdit', 'Adresse': 'TextEdit', 'Activite': 'TextEdit', 'EN': 'TextEdit', 'Surface': 'Range', 'Note 2025': 'Range', 'Emp': 'TextEdit', 'DateTerrai': 'DateTime', 'Mod2014': 'TextEdit', 'Code2014': 'TextEdit', 'Mod2015': 'TextEdit', 'Code2015': 'TextEdit', 'Mod2016': 'TextEdit', 'Code2016': 'TextEdit', 'Mod2017': 'TextEdit', 'Code2017': 'TextEdit', 'Mod2018': 'TextEdit', 'Code2018': 'TextEdit', 'Mod2019': 'TextEdit', 'Code2019': 'TextEdit', 'Mod2020': 'TextEdit', 'Code2020': 'TextEdit', 'Mod2025': 'TextEdit', 'Code2025': 'TextEdit', 'Ville': 'TextEdit', 'catégorie': 'TextEdit', });
lyr_Locauxvacantsentravaux_2.set('fieldImages', {'fid': 'TextEdit', 'Surface qfield': 'Range', 'ROWID_ID': 'Range', 'ID': 'Range', 'IDENTIFICA': 'TextEdit', 'Ordre': 'Range', 'Etablissem': 'TextEdit', 'Numero': 'TextEdit', 'Adresse': 'TextEdit', 'Activite': 'TextEdit', 'EN': 'TextEdit', 'Surface': 'Range', 'Note 2025': 'Range', 'Emp': 'TextEdit', 'DateTerrai': 'DateTime', 'Mod2014': 'TextEdit', 'Code2014': 'TextEdit', 'Mod2015': 'TextEdit', 'Code2015': 'TextEdit', 'Mod2016': 'TextEdit', 'Code2016': 'TextEdit', 'Mod2017': 'TextEdit', 'Code2017': 'TextEdit', 'Mod2018': 'TextEdit', 'Code2018': 'TextEdit', 'Mod2019': 'TextEdit', 'Code2019': 'TextEdit', 'Mod2020': 'TextEdit', 'Code2020': 'TextEdit', 'Mod2025': 'TextEdit', 'Code2025': 'TextEdit', 'Ville': 'TextEdit', 'catégorie': 'TextEdit', 'Export pdf': 'TextEdit', });
lyr_EmplacementN2_3.set('fieldImages', {'fid': 'TextEdit', 'Surface qfield': 'Range', 'ROWID_ID': 'Range', 'ID': 'Range', 'IDENTIFICA': 'TextEdit', 'Ordre': 'Range', 'Etablissem': 'TextEdit', 'Numero': 'TextEdit', 'Adresse': 'TextEdit', 'Activite': 'TextEdit', 'EN': 'TextEdit', 'Surface': 'Range', 'Note 2025': 'Range', 'Emp': 'TextEdit', 'DateTerrai': 'DateTime', 'Mod2014': 'TextEdit', 'Code2014': 'TextEdit', 'Mod2015': 'TextEdit', 'Code2015': 'TextEdit', 'Mod2016': 'TextEdit', 'Code2016': 'TextEdit', 'Mod2017': 'TextEdit', 'Code2017': 'TextEdit', 'Mod2018': 'TextEdit', 'Code2018': 'TextEdit', 'Mod2019': 'TextEdit', 'Code2019': 'TextEdit', 'Mod2020': 'TextEdit', 'Code2020': 'TextEdit', 'Mod2025': 'TextEdit', 'Code2025': 'TextEdit', 'Ville': 'TextEdit', 'catégorie': 'TextEdit', });
lyr_EmplacementN1_4.set('fieldImages', {'fid': 'TextEdit', 'Surface qfield': 'Range', 'ROWID_ID': 'Range', 'ID': 'Range', 'IDENTIFICA': 'TextEdit', 'Ordre': 'Range', 'Etablissem': 'TextEdit', 'Numero': 'TextEdit', 'Adresse': 'TextEdit', 'Activite': 'TextEdit', 'EN': 'TextEdit', 'Surface': 'Range', 'Note 2025': 'Range', 'Emp': 'TextEdit', 'DateTerrai': 'DateTime', 'Mod2014': 'TextEdit', 'Code2014': 'TextEdit', 'Mod2015': 'TextEdit', 'Code2015': 'TextEdit', 'Mod2016': 'TextEdit', 'Code2016': 'TextEdit', 'Mod2017': 'TextEdit', 'Code2017': 'TextEdit', 'Mod2018': 'TextEdit', 'Code2018': 'TextEdit', 'Mod2019': 'TextEdit', 'Code2019': 'TextEdit', 'Mod2020': 'TextEdit', 'Code2020': 'TextEdit', 'Mod2025': 'TextEdit', 'Code2025': 'TextEdit', 'Ville': 'TextEdit', 'catégorie': 'TextEdit', });
lyr_EnseignesNationales_5.set('fieldImages', {'fid': 'TextEdit', 'Surface qfield': 'Range', 'ROWID_ID': 'Range', 'ID': 'Range', 'IDENTIFICA': 'TextEdit', 'Ordre': 'Range', 'Etablissem': 'TextEdit', 'Numero': 'TextEdit', 'Adresse': 'TextEdit', 'Activite': 'TextEdit', 'EN': 'TextEdit', 'Surface': 'Range', 'Note 2025': 'Range', 'Emp': 'TextEdit', 'DateTerrai': 'DateTime', 'Mod2014': 'TextEdit', 'Code2014': 'TextEdit', 'Mod2015': 'TextEdit', 'Code2015': 'TextEdit', 'Mod2016': 'TextEdit', 'Code2016': 'TextEdit', 'Mod2017': 'TextEdit', 'Code2017': 'TextEdit', 'Mod2018': 'TextEdit', 'Code2018': 'TextEdit', 'Mod2019': 'TextEdit', 'Code2019': 'TextEdit', 'Mod2020': 'TextEdit', 'Code2020': 'TextEdit', 'Mod2025': 'TextEdit', 'Code2025': 'TextEdit', 'Ville': 'TextEdit', 'catégorie': 'TextEdit', });
lyr_Notedesdevantures_6.set('fieldImages', {'fid': 'TextEdit', 'Surface qfield': 'Range', 'ROWID_ID': 'Range', 'ID': 'Range', 'IDENTIFICA': 'TextEdit', 'Ordre': 'Range', 'Etablissem': 'TextEdit', 'Numero': 'TextEdit', 'Adresse': 'TextEdit', 'Activite': 'TextEdit', 'EN': 'TextEdit', 'Surface': 'Range', 'Note 2025': 'Range', 'Emp': 'TextEdit', 'DateTerrai': 'DateTime', 'Mod2014': 'TextEdit', 'Code2014': 'TextEdit', 'Mod2015': 'TextEdit', 'Code2015': 'TextEdit', 'Mod2016': 'TextEdit', 'Code2016': 'TextEdit', 'Mod2017': 'TextEdit', 'Code2017': 'TextEdit', 'Mod2018': 'TextEdit', 'Code2018': 'TextEdit', 'Mod2019': 'TextEdit', 'Code2019': 'TextEdit', 'Mod2020': 'TextEdit', 'Code2020': 'TextEdit', 'Mod2025': 'TextEdit', 'Code2025': 'TextEdit', 'Ville': 'TextEdit', 'catégorie': 'TextEdit', });
lyr_Coeur_du_var_2025__catgoriesdactivits_7.set('fieldImages', {'fid': 'TextEdit', 'Surface qfield': 'Range', 'ROWID_ID': 'Range', 'ID': 'Range', 'IDENTIFICA': 'TextEdit', 'Ordre': 'Range', 'Etablissem': 'TextEdit', 'Numero': 'TextEdit', 'Adresse': 'TextEdit', 'Activite': 'TextEdit', 'EN': 'TextEdit', 'Surface': 'Range', 'Note 2025': 'Range', 'Emp': 'TextEdit', 'DateTerrai': 'DateTime', 'Mod2014': 'TextEdit', 'Code2014': 'TextEdit', 'Mod2015': 'TextEdit', 'Code2015': 'TextEdit', 'Mod2016': 'TextEdit', 'Code2016': 'TextEdit', 'Mod2017': 'TextEdit', 'Code2017': 'TextEdit', 'Mod2018': 'TextEdit', 'Code2018': 'TextEdit', 'Mod2019': 'TextEdit', 'Code2019': 'TextEdit', 'Mod2020': 'TextEdit', 'Code2020': 'TextEdit', 'Mod2025': 'TextEdit', 'Code2025': 'TextEdit', 'Ville': 'TextEdit', 'catégorie': 'TextEdit', 'Export pdf': 'TextEdit', });
lyr_MutationdactivitsEnseignes_1.set('fieldLabels', {'fid': 'hidden field', 'Surface qfield': 'inline label - visible with data', 'ROWID_ID': 'hidden field', 'ID': 'hidden field', 'IDENTIFICA': 'hidden field', 'Ordre': 'hidden field', 'Etablissem': 'inline label - always visible', 'Numero': 'inline label - always visible', 'Adresse': 'inline label - always visible', 'Activite': 'inline label - visible with data', 'EN': 'inline label - always visible', 'Surface': 'hidden field', 'Note 2025': 'inline label - visible with data', 'Emp': 'inline label - always visible', 'DateTerrai': 'hidden field', 'Mod2014': 'hidden field', 'Code2014': 'hidden field', 'Mod2015': 'hidden field', 'Code2015': 'hidden field', 'Mod2016': 'hidden field', 'Code2016': 'hidden field', 'Mod2017': 'hidden field', 'Code2017': 'hidden field', 'Mod2018': 'hidden field', 'Code2018': 'hidden field', 'Mod2019': 'hidden field', 'Code2019': 'hidden field', 'Mod2020': 'hidden field', 'Code2020': 'hidden field', 'Mod2025': 'hidden field', 'Code2025': 'hidden field', 'Ville': 'inline label - visible with data', 'catégorie': 'inline label - visible with data', });
lyr_Locauxvacantsentravaux_2.set('fieldLabels', {'fid': 'hidden field', 'Surface qfield': 'inline label - visible with data', 'ROWID_ID': 'hidden field', 'ID': 'hidden field', 'IDENTIFICA': 'hidden field', 'Ordre': 'hidden field', 'Etablissem': 'inline label - always visible', 'Numero': 'inline label - always visible', 'Adresse': 'inline label - always visible', 'Activite': 'inline label - visible with data', 'EN': 'inline label - always visible', 'Surface': 'hidden field', 'Note 2025': 'inline label - visible with data', 'Emp': 'inline label - always visible', 'DateTerrai': 'hidden field', 'Mod2014': 'hidden field', 'Code2014': 'hidden field', 'Mod2015': 'hidden field', 'Code2015': 'hidden field', 'Mod2016': 'hidden field', 'Code2016': 'hidden field', 'Mod2017': 'hidden field', 'Code2017': 'hidden field', 'Mod2018': 'hidden field', 'Code2018': 'hidden field', 'Mod2019': 'hidden field', 'Code2019': 'hidden field', 'Mod2020': 'hidden field', 'Code2020': 'hidden field', 'Mod2025': 'hidden field', 'Code2025': 'hidden field', 'Ville': 'inline label - visible with data', 'catégorie': 'inline label - visible with data', 'Export pdf': 'inline label - visible with data', });
lyr_EmplacementN2_3.set('fieldLabels', {'fid': 'hidden field', 'Surface qfield': 'inline label - visible with data', 'ROWID_ID': 'hidden field', 'ID': 'hidden field', 'IDENTIFICA': 'hidden field', 'Ordre': 'hidden field', 'Etablissem': 'inline label - always visible', 'Numero': 'inline label - always visible', 'Adresse': 'inline label - always visible', 'Activite': 'inline label - visible with data', 'EN': 'inline label - visible with data', 'Surface': 'hidden field', 'Note 2025': 'inline label - visible with data', 'Emp': 'inline label - always visible', 'DateTerrai': 'hidden field', 'Mod2014': 'hidden field', 'Code2014': 'hidden field', 'Mod2015': 'hidden field', 'Code2015': 'hidden field', 'Mod2016': 'hidden field', 'Code2016': 'hidden field', 'Mod2017': 'hidden field', 'Code2017': 'hidden field', 'Mod2018': 'hidden field', 'Code2018': 'hidden field', 'Mod2019': 'hidden field', 'Code2019': 'hidden field', 'Mod2020': 'hidden field', 'Code2020': 'hidden field', 'Mod2025': 'hidden field', 'Code2025': 'hidden field', 'Ville': 'inline label - visible with data', 'catégorie': 'inline label - visible with data', });
lyr_EmplacementN1_4.set('fieldLabels', {'fid': 'hidden field', 'Surface qfield': 'inline label - always visible', 'ROWID_ID': 'hidden field', 'ID': 'hidden field', 'IDENTIFICA': 'hidden field', 'Ordre': 'hidden field', 'Etablissem': 'inline label - always visible', 'Numero': 'inline label - always visible', 'Adresse': 'inline label - always visible', 'Activite': 'inline label - visible with data', 'EN': 'inline label - visible with data', 'Surface': 'hidden field', 'Note 2025': 'inline label - visible with data', 'Emp': 'inline label - always visible', 'DateTerrai': 'hidden field', 'Mod2014': 'hidden field', 'Code2014': 'hidden field', 'Mod2015': 'hidden field', 'Code2015': 'hidden field', 'Mod2016': 'hidden field', 'Code2016': 'hidden field', 'Mod2017': 'hidden field', 'Code2017': 'hidden field', 'Mod2018': 'hidden field', 'Code2018': 'hidden field', 'Mod2019': 'hidden field', 'Code2019': 'hidden field', 'Mod2020': 'hidden field', 'Code2020': 'hidden field', 'Mod2025': 'hidden field', 'Code2025': 'no label', 'Ville': 'inline label - visible with data', 'catégorie': 'inline label - visible with data', });
lyr_EnseignesNationales_5.set('fieldLabels', {'fid': 'hidden field', 'Surface qfield': 'hidden field', 'ROWID_ID': 'hidden field', 'ID': 'hidden field', 'IDENTIFICA': 'hidden field', 'Ordre': 'hidden field', 'Etablissem': 'inline label - always visible', 'Numero': 'inline label - always visible', 'Adresse': 'inline label - always visible', 'Activite': 'inline label - visible with data', 'EN': 'inline label - visible with data', 'Surface': 'hidden field', 'Note 2025': 'inline label - visible with data', 'Emp': 'inline label - always visible', 'DateTerrai': 'hidden field', 'Mod2014': 'hidden field', 'Code2014': 'hidden field', 'Mod2015': 'hidden field', 'Code2015': 'hidden field', 'Mod2016': 'hidden field', 'Code2016': 'hidden field', 'Mod2017': 'hidden field', 'Code2017': 'hidden field', 'Mod2018': 'hidden field', 'Code2018': 'hidden field', 'Mod2019': 'hidden field', 'Code2019': 'hidden field', 'Mod2020': 'hidden field', 'Code2020': 'hidden field', 'Mod2025': 'hidden field', 'Code2025': 'hidden field', 'Ville': 'inline label - visible with data', 'catégorie': 'inline label - visible with data', });
lyr_Notedesdevantures_6.set('fieldLabels', {'fid': 'hidden field', 'Surface qfield': 'inline label - visible with data', 'ROWID_ID': 'hidden field', 'ID': 'hidden field', 'IDENTIFICA': 'hidden field', 'Ordre': 'hidden field', 'Etablissem': 'inline label - always visible', 'Numero': 'inline label - always visible', 'Adresse': 'inline label - always visible', 'Activite': 'inline label - visible with data', 'EN': 'inline label - always visible', 'Surface': 'hidden field', 'Note 2025': 'inline label - visible with data', 'Emp': 'inline label - always visible', 'DateTerrai': 'hidden field', 'Mod2014': 'hidden field', 'Code2014': 'hidden field', 'Mod2015': 'hidden field', 'Code2015': 'hidden field', 'Mod2016': 'hidden field', 'Code2016': 'hidden field', 'Mod2017': 'hidden field', 'Code2017': 'hidden field', 'Mod2018': 'hidden field', 'Code2018': 'hidden field', 'Mod2019': 'hidden field', 'Code2019': 'hidden field', 'Mod2020': 'hidden field', 'Code2020': 'hidden field', 'Mod2025': 'hidden field', 'Code2025': 'hidden field', 'Ville': 'inline label - visible with data', 'catégorie': 'inline label - visible with data', });
lyr_Coeur_du_var_2025__catgoriesdactivits_7.set('fieldLabels', {'fid': 'hidden field', 'Surface qfield': 'inline label - always visible', 'ROWID_ID': 'hidden field', 'ID': 'hidden field', 'IDENTIFICA': 'hidden field', 'Ordre': 'hidden field', 'Etablissem': 'inline label - always visible', 'Numero': 'inline label - always visible', 'Adresse': 'inline label - always visible', 'Activite': 'no label', 'EN': 'inline label - always visible', 'Surface': 'hidden field', 'Note 2025': 'inline label - visible with data', 'Emp': 'inline label - always visible', 'DateTerrai': 'hidden field', 'Mod2014': 'hidden field', 'Code2014': 'hidden field', 'Mod2015': 'hidden field', 'Code2015': 'hidden field', 'Mod2016': 'hidden field', 'Code2016': 'hidden field', 'Mod2017': 'hidden field', 'Code2017': 'hidden field', 'Mod2018': 'hidden field', 'Code2018': 'hidden field', 'Mod2019': 'hidden field', 'Code2019': 'hidden field', 'Mod2020': 'hidden field', 'Code2020': 'hidden field', 'Mod2025': 'hidden field', 'Code2025': 'hidden field', 'Ville': 'inline label - visible with data', 'catégorie': 'inline label - visible with data', 'Export pdf': 'inline label - visible with data', });
lyr_Coeur_du_var_2025__catgoriesdactivits_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});