import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const infoData = [
    { label: "ชื่อ", value: "จรรญพร ประเสริฐกุล" },
    { label: "ชื่อเล่น", value: "เนต" },
    { label: "อีเมล", value: "janyaprom2004@gmail.com" },
  ];

  const eduData = [
    "ระดับอุดมศึกษา: มหาวิทยาลัยธุรกิจบัณฑิตย์",
    "กำลังศึกษา ชั้นปริญญาตรี ปีที่ 3",
  ];

  const addressData = [
    "บ้านเลขที่ 47/2 ม.5 ต.บางรักน้อย อ.เมือง จ.นนทบุรี",
  ];

  const likeData = [
    "ชอบหาของกินอร่อย ๆ",
    "เล่นกีฬา",
    "เล่นเกม",
  ];

  const dislikeData = [
    "ไม่ชอบอะไรที่ยุ่งยาก",
  ];

  return (
    <ScrollView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.header}>
          <Text style={styles.headerText}>My Profile</Text>
        </View>

        <View style={styles.row}>
          <View style={[styles.card, { backgroundColor: "#8E44AD" }]}>
            <Text style={styles.cardTitle}>รหัส</Text>
            <Text style={styles.cardValue}>66110982</Text>
          </View>
          <View style={[styles.card, { backgroundColor: "#E67E22" }]}>
            <Text style={styles.cardTitle}>คณะ</Text>
            <Text style={styles.cardValue}>วิทยาลัยวิศวกรรมศาสตร์และเทคโนโลยี</Text>
          </View>
          <View style={[styles.card, { backgroundColor: "#1ABC9C" }]}>
            <Text style={styles.cardTitle}>สาขา</Text>
            <Text style={styles.cardValue}>วิศวกรรมศาสตรบัณฑิต สาขาวิชาวิศวกรรมคอมพิวเตอร์</Text>
          </View>
        </View>

        <Text style={styles.sectionHeading}>ข้อมูลส่วนตัว:</Text>
        <View style={styles.contentGroup}>
          {infoData.map((item, index) => (
            <View key={index} style={styles.infoBox}>
              <View style={[styles.leftBar, { backgroundColor: "#8E44AD" }]} />
              <Text style={styles.infoText}>{item.label}: {item.value}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionHeading}>การศึกษา:</Text>
        <View style={styles.contentGroup}>
          {eduData.map((text, index) => (
            <View key={index} style={styles.infoBox}>
              <View style={[styles.leftBar, { backgroundColor: "#8E44AD" }]} />
              <Text style={styles.infoText}>{text}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionHeading}>ที่อยู่:</Text>
        <View style={styles.contentGroup}>
          {addressData.map((text, index) => (
            <View key={index} style={styles.infoBox}>
              <View style={[styles.leftBar, { backgroundColor: "#8E44AD" }]} />
              <Text style={styles.infoText}>{text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.listContainer}>
          <View style={styles.orangeHeader}>
            <Text style={styles.orangeHeaderText}>สิ่งที่ชอบ</Text>
          </View>
          {likeData.map((text, index) => (
            <View key={index} style={[styles.listRow, index === likeData.length - 1 && { borderBottomWidth: 0 }]}>
              <View style={[styles.dot, { backgroundColor: "#1ABC9C" }]} />
              <Text style={styles.listText}>{text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.listContainer}>
          <View style={styles.orangeHeader}>
            <Text style={styles.orangeHeaderText}>สิ่งที่ไม่ชอบ</Text>
          </View>
          {dislikeData.map((text, index) => (
            <View key={index} style={[styles.listRow, index === dislikeData.length - 1 && { borderBottomWidth: 0 }]}>
              <View style={[styles.dot, { backgroundColor: "#E74C3C" }]} />
              <Text style={styles.listText}>{text}</Text>
            </View>
          ))}
        </View>

      </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  scrollContent: {
    paddingBottom: 30,
  },
  header: {
    backgroundColor: "#2C3E50",
    margin: 16,
    paddingVertical: 35,
    borderRadius: 10,
    alignItems: "center",
    elevation: 5,
  },
  headerText: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "bold",
  },
  row: {
    flexDirection: "row",
    paddingHorizontal: 12,
    marginBottom: 20,
  },
  card: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 20,
    paddingHorizontal: 8,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    height: 100,
  },
  cardTitle: {
    color: "#FFF",
    fontSize: 14,
    fontWeight: "600",
  },
  cardValue: {
    color: "#FFF",
    fontWeight: "bold",
    marginTop: 5,
    textAlign: "center",
    fontSize: 11,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 18,
    marginTop: 10,
    marginBottom: 8,
    color: "#333",
  },
  contentGroup: {
    marginBottom: 15,
  },
  infoBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    marginHorizontal: 16,
    marginVertical: 4,
    paddingVertical: 15,
    paddingHorizontal: 12,
    borderRadius: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  leftBar: {
    width: 5,
    height: "100%",
    position: "absolute",
    left: 0,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
  infoText: {
    fontSize: 15,
    marginLeft: 10,
    color: "#444",
  },
  listContainer: {
    backgroundColor: "#FFF",
    marginHorizontal: 16,
    marginTop: 20,
    borderRadius: 8,
    overflow: "hidden",
    elevation: 3,
  },
  orangeHeader: {
    backgroundColor: "#E67E22",
    padding: 15,
  },
  orangeHeaderText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 20,
  },
  listRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
  },
  listText: {
    fontSize: 14,
    color: "#555",
    flex: 1,
  },
});