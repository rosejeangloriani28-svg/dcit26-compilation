import React from 'react';
import {
  Button,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function SampleModal(props) {
  return (
    <Modal visible={props.visible} animationType="slide">
      <View style={styles.modalContainer}>
        <Image
          source={require('../assets/DSC_0195.jpg')}
          style={styles.image}
        />

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
        >
          <Text style={styles.text}>
            Looking at this photo always reminds me of how grateful I am to
            have crossed paths with these people. What started as simple
            organization tasks and shared schedules slowly turned into one
            of the most meaningful support systems in my life. Through stressful
            deadlines, sleepless nights, and the everyday chaos
            of college, they have been a constant source of warmth, laughter,
            and reassurance.
          </Text>

          <Text style={styles.text}>
            I cherish them deeply because they never let me walk through hard
            seasons alone. Whenever self-doubt creeps in or the workload feels
            overwhelming, their encouragement reminds me of what I am capable
            of achieving. They celebrate small victories as enthusiastically as
            big milestones, and they listen without judgment whenever things do
            not go according to plan.
          </Text>

          <Text style={styles.text}>
            More than the memories we share—from spontaneous campus hangouts to
            festive moments like this one, it is the way they have helped me
            grow that matters most. Being around people who are kind, driven,
            and genuine has taught me patience, empathy, and the courage to
            keep stepping outside my comfort zone.
          </Text>

          <Text style={styles.text}>
            They have challenged me to become a better teammate, a more
            thoughtful friend, and a stronger version of myself. No matter where
            our paths lead after graduation, I will always carry the lessons,
            inside jokes, and unconditional support they have given me.
          </Text>
        </ScrollView>

        <View style={styles.buttonWrapper}>
          <Button title="CLOSE" color="#E53935" onPress={props.onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: '#E6E6FA',
    paddingTop: 36,
    paddingBottom: 24,
    paddingHorizontal: 22,
    alignItems: 'center',
  },
  image: {
    width: 250,
    height: 165,
    borderRadius: 12,
    marginBottom: 18,
    resizeMode: 'cover',
  },
  scrollView: {
    flex: 1,
    width: '100%',
    marginBottom: 16,
  },
  scrollContent: {
    paddingHorizontal: 4,
    paddingBottom: 8,
  },
  text: {
    fontSize: 15,
    lineHeight: 23,
    color: '#222222',
    textAlign: 'justify',
    marginBottom: 14,
  },
  buttonWrapper: {
    minWidth: 100,
  },
});