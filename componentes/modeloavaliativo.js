"use client";

// Importamos as peças que vamos usar
import { Document, Page, StyleSheet, Text, View, Image } from "@react-pdf/renderer";
 
// StyleSheet.create cria os estilos (como CSS, mas em objeto JS)
const estilos = StyleSheet.create({
  pagina: { padding: 40 },
  nome: { fontSize: 24 },
  cargo: { fontSize: 14, color: "grey", marginBottom: 20 },
  texto: { fontSize: 12, marginBottom: 4 },
});
 
// Componente que descreve o nosso PDF
export default function CurriculoSimples() {
  return (
    <Document>
      <Page size="A4" style={estilos.pagina}>
 
        {/* primeira linha */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            padding: 10,
            borderRadius: 2,
          }}
        >
          {/* 4 quadrados */}
          <View
            style={{
              flexDirection: "column",
              padding: 10,
              gap: 10,
              borderWidth: 3,
              borderColor: "#18181B",
              borderRadius: 2,
            }}
          >
            <View style={{ flexDirection: "row", gap: 20 }}>
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderWidth: 3,
                  borderColor: "#ff7070",
                  backgroundColor: "#ff7070",
                  borderRadius: 8,
                }}
              />
 
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderWidth: 3,
                  borderColor: "#ff7070",
                  backgroundColor: "#ff7070",
                  borderRadius: 8,
                }}
              />
            </View>
 
            <View style={{ flexDirection: "row", gap: 20 }}>
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderWidth: 3,
                  borderColor: "#ff7070",
                  backgroundColor: "#ff7070",
                  borderRadius: 8,
                }}
              />
 
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderWidth: 3,
                  borderColor: "#ff7070",
                  backgroundColor: "#ff7070",
                  borderRadius: 8,
                }}
              />
            </View>
          </View>
          {/* 3 círculos */}
          <View
            style={{
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              padding: 10,
              borderWidth: 3,
              borderColor: "#18181B",
              borderRadius: 2,
            }}
          >
            <View style={{ flexDirection: "row", gap: 20 }}>
              <View
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 46,
                  borderWidth: 3,
                  borderColor: "#ff7070",
                  backgroundColor: "#ff7070"
                }}
              />
              <View
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 46,
                  borderWidth: 3,
                  borderColor: "#ff7070",
                  backgroundColor: "#ff7070"
                }}
              />
              <View
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 46,
                  borderWidth: 3,
                  borderColor: "#ff7070",
                  backgroundColor: "#ff7070"
                }}
              />
            </View>
          </View>
        </View>
 
            {/* barra de progresso */}
        <View
          style={{
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            padding: 10,

            borderRadius: 2,
          }}
        >
            <Text style={{ fontSize: 12, marginBottom: 4, color: "#000000"}}>
            Tokyo Ghoul</Text>
          <View style={{ height: 9, backgroundColor: "#E4E4E7", borderRadius: 5, width: "100%" }}>
 
            <View
              style={{
                height: 9,
                width: "40%",
                backgroundColor: "#ff7070",
                borderRadius: 5,
              }}
            />
          </View>
 
          <Text style={{ fontSize: 12, marginBottom: 4, color: "#000000"}}>
            Bleach</Text>
          <View style={{ height: 9, backgroundColor: "#E4E4E7", borderRadius: 5, width: "100%" }}>
 
            <View
              style={{
                height: 9,
                width: "90%",
                backgroundColor: "#ff7070",
                borderRadius: 5,
              }}
            />
          </View>
 
          <Text style={{ fontSize: 12, marginBottom: 4, color: "#000000"}}>
            FullMetal</Text>
          <View style={{ height: 9, backgroundColor: "#E4E4E7", borderRadius: 5, width: "100%" }}>
 
            <View
              style={{
                height: 9,
                width: "70%",
                backgroundColor: "#ff7070",
                borderRadius: 5,
              }}
            />
          </View>
        </View>
 
{/* duas caixas */}
            <View
          style={{
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            padding: 10,
            borderRadius: 2,
          }}
        >
          <View style={{ flexDirection: "row", gap: 20 }}>
              <View
                style={{
                  width: 200,
                  height: 100,
                  borderWidth: 3,
                  borderColor: "#18181B",
                  borderRadius: 8,
                }}
              >
                <Text style={{ fontSize: 10, marginBottom: 8, color: "#000000",  fontStyle: "italic"}}>
                "Não existe isso de 'culpa', existem apenas pessoas fracas, E eu era fraco." -Kaneki Ken
                </Text>
              </View>
 
              <View
                style={{
                  width: 200,
                  height: 100,
                  borderWidth: 3,
                  borderColor: "#18181B",
                  borderRadius: 8,
                }}
                >
                <Text style={{ fontSize: 10, marginBottom: 6, color: "#000000", fontStyle: "italic"}}>
              "Uma lição sem dor não tem sentido. Porque as pessoas não podem ganhar nada sem sacrificar algo em troca." -Edward Elric
                </Text>
              </View>
           </View>
           
        </View>
 
 
        {/*retangulo*/}
        <View
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            padding: 10,
            borderRadius: 2,
          }}
        >
          <View style={{display: "flex", flexDirection: "row",alignItems: "center", justifyContent: "center", gap: 20 }}>
              <View
                style={{
                  width: 423,
                  height: 100,
                  borderWidth: 3,
                  borderColor: "#18181B",
                  borderRadius: 8,
                  alignItems: "center", justifyContent: "center"
                }}
              >
                <Text style={{ fontSize: 10, marginBottom: 6, color: "#000000", fontStyle: "italic"}}>
               "Se podes dizer que teu coração é integro, só isso já configura tua força." -Rukia Kuchiki
                </Text>
              </View>
          </View>
        </View>
         
         <View
         style={{
          width: 500,
          height: 120,
          gap: 10,
          padding: 10,
        }}
      >
        <View style={{flexDirection: "column",height: 4,backgroundColor: "#18181B", borderRadius: 2,marginBottom: 8,}} />
        <View style={{borderBottomWidth: 2,borderBottomColor: "#ff7070",borderBottomStyle: "dashed",}} />
        <View style={{flexDirection: "column",height: 4,backgroundColor: "#18181B", borderRadius: 2,marginBottom: 8,}} />
        </View>



      


      </Page>
    </Document>
  );
}
 
 