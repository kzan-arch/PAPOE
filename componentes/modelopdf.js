"use client";

import { Document, Page, StyleSheet, View, Text } from "@react-pdf/renderer";

export const styles = StyleSheet.create({
  page: {
    padding: 0,
    backgroundColor: "#red",
    fontFamily: "Helvetica",
  },

  container: {
    flexDirection: "row",
    height: "100%",
  },

  // SIDEBAR
  sidebar: {
    width: "32%",
    backgroundColor: "#0f4c5c",
    color: "#fff",
    padding: 25,
  },

  profileName: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 4,
  },

  profession: {
    fontSize: 12,
    color: "#f9c74f",
    marginBottom: 25,
  },

  sectionTitleWhite: {
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 8,
    textTransform: "uppercase",
  },

  sidebarText: {
    fontSize: 10,
    marginBottom: 4,
    lineHeight: 1.5,
  },

  skill: {
    fontSize: 10,
    marginBottom: 6,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: "#ffffff30",
  },

  // CONTEÚDO
  content: {
    flex: 1,
    padding: 30,
  },

  section: {
    marginBottom: 18,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 6,
  },

  sectionTitle: {
    fontSize: 14,
    color: "#0f4c5c",
    fontWeight: "bold",
    marginBottom: 8,
    textTransform: "uppercase",
  },

  text: {
    fontSize: 11,
    color: "#444",
    lineHeight: 1.6,
  },

  experienceTitle: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#222",
  },

  experienceDate: {
    fontSize: 10,
    color: "#777",
    marginBottom: 4,
  },

  badge: {
    backgroundColor: "#f9c74f",
    color: "#000",
    padding: 4,
    borderRadius: 4,
    fontSize: 9,
    width: 80,
    textAlign: "center",
    marginTop: 5,
  },
});

export default function CurriculoSimples() {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.container}>
          <View style={styles.sidebar}>
            <Text style={styles.profileName}>Kauan Vinicius </Text>
            <Text style={styles.profession}>T.I senac</Text>

    <Text style={styles.sectionTitleWhite}>Contato</Text>
    <Text style={styles.sidebarText}>kauan@gmail.com</Text>
    <Text style={styles.sidebarText}>(35) 99999-0000</Text>
    <Text style={styles.sidebarText}>Lavras - MG</Text>

    <Text style={[styles.sectionTitleWhite, { marginTop: 20 }]}>
      Habilidades
    </Text>S

    <Text style={styles.skill}>Pacote Office</Text>
    <Text style={styles.skill}>Comunicação</Text>
    <Text style={styles.skill}>Organização</Text>
    <Text style={styles.skill}>Trabalho em equipe</Text>
  </View>

  <View style={styles.content}>
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Resumo</Text>
      <Text style={styles.text}>
        Estudante do Ensino Médio buscando primeira oportunidade
        profissional para desenvolver habilidades e adquirir experiência.
      </Text>
    </View>

    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Experiência</Text>

      <Text style={styles.experienceTitle}>
        Voluntário - Feira de Ciências
      </Text>
      <Text style={styles.experienceDate}>2024/25/26</Text>

      <Text style={styles.experienceTitle}>
        Estudante -  Curso de T.I no Senac
      </Text>
      <Text style={styles.experienceDate}>2025 - 2026</Text>
    </View>

    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Formação</Text>
      <Text style={styles.text}>
        Ensino Médio - Em andamento
      </Text>
    </View>
  </View>
</View>
      </Page>
    </Document>
  );
}