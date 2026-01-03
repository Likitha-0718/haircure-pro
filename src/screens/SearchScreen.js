import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Modal,
  ScrollView,
} from 'react-native';
const hairProblems = [
  'Hair fall',
  'Dandruff',
  'Dry scalp',
  'Oily hair',
  'Hair breakage',
  'Hair thinning',
  'Split ends',
  'Frizzy hair',
  'Itchy scalp',
  'Grey hair',
];
export default function SearchScreen({ route }) {
  const { userHairType = 'Normal' } = route.params || {};
  const [query, setQuery] = useState('');
  const [filteredProblems, setFilteredProblems] = useState([]);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedSolution, setSelectedSolution] = useState(null);
  const solutions = {
    'Hair fall': {
      Dry: {
        home: {
          remedy: 'Apply coconut oil and aloe vera gel.',
          detail:
            'Apply 2-3 drops to scalp twice a week. Rich in vitamins E and C that nourish the scalp and reduce dryness.',
        },
        ayurveda: {
          remedy: 'Use Bhringraj oil regularly.',
          detail:
            'Massage gently and leave overnight. Bhringraj promotes hair growth and reduces dryness.',
        },
        cosmetics: {
          remedy: "Try L'Oréal Anti-Hair Fall Shampoo for dry hair.",
          detail:
            'Use every alternate day. Contains Arginine that strengthens hair roots and improves scalp health.',
        },
      },
      Oily: {
        home: {
          remedy: 'Use lemon juice diluted with water on scalp.',
          detail:
            'Apply once a week for 10 minutes. Rich in vitamin C and citric acid, it helps reduce oiliness and control hair fall.',
        },
        ayurveda: {
          remedy: 'Use neem oil before washing hair.',
          detail:
            'Massage neem oil 30 minutes before wash. Neem has antibacterial properties that reduce scalp infections.',
        },
        cosmetics: {
          remedy: 'Use Himalaya Anti-Hair Fall Shampoo.',
          detail:
            'Use twice a week. Contains Butea Frondosa extract that strengthens hair roots and controls oiliness.',
        },
      },
      Normal: {
        home: {
          remedy: 'Apply onion juice twice a week.',
          detail:
            'Leave for 30 minutes before washing. Sulfur in onion boosts hair growth and scalp circulation.',
        },
        ayurveda: {
          remedy: 'Use Bhringraj oil regularly.',
          detail:
            'Massage and leave overnight. Enhances blood flow and strengthens follicles for normal hair.',
        },
        cosmetics: {
          remedy: "Try L'Oréal Anti-Hair Fall Shampoo.",
          detail:
            'Use every alternate day. Arginine nourishes the scalp and reduces breakage effectively.',
        },
      },
    },
    'Dandruff': {
      Dry: {
        home: {
          remedy: 'Use yogurt and honey mask.',
          detail:
            'Apply for 30 minutes weekly. Yogurt provides probiotics and honey soothes inflammation.',
        },
        ayurveda: {
          remedy: 'Use neem and tulsi oil blend.',
          detail:
            'Massage twice a week. Antifungal herbs reduce dandruff naturally and hydrate the scalp.',
        },
        cosmetics: {
          remedy: 'Use Head & Shoulders Dry Scalp Shampoo.',
          detail:
            'Use twice a week. Zinc pyrithione helps reduce flakes and itchiness.',
        },
      },
      Oily: {
        home: {
          remedy: 'Use lemon and curd as hair mask.',
          detail:
            'Apply weekly for 20 minutes. Citric acid balances oil production; curd soothes scalp.',
        },
        ayurveda: {
          remedy: 'Use neem oil before washing.',
          detail:
            'Leave for 30 minutes. Neem oil’s antifungal properties treat oily dandruff.',
        },
        cosmetics: {
          remedy: 'Use Head & Shoulders anti-dandruff shampoo.',
          detail:
            'Use thrice weekly. Contains zinc pyrithione to fight dandruff causing fungus.',
        },
      },
      Normal: {
        home: {
          remedy: 'Use lemon and curd hair mask.',
          detail:
            'Apply once a week for 20 minutes. Curd moisturizes, lemon cleanses the scalp.',
        },
        ayurveda: {
          remedy: 'Use neem oil massage before wash.',
          detail:
            'Massage and leave 30 minutes. Treats scalp buildup and itching.',
        },
        cosmetics: {
          remedy: 'Use Head & Shoulders anti-dandruff shampoo.',
          detail:
            'Use 2-3 times a week. Effective against dandruff-causing yeast.',
        },
      },
    },

    'Dry scalp': {
      Dry: {
        home: {
          remedy: 'Apply warm olive oil with honey.',
          detail:
            'Massage twice weekly for 20 minutes. Olive oil moisturizes deeply, honey soothes irritation.',
        },
        ayurveda: {
          remedy: 'Use sesame oil with a few drops of eucalyptus oil.',
          detail:
            'Massage and leave overnight. Sesame oil nourishes, eucalyptus relieves dryness.',
        },
        cosmetics: {
          remedy: 'Use Neutrogena T/Gel Therapeutic Shampoo.',
          detail:
            'Use 2 times per week. Controls dryness and soothes scalp irritation.',
        },
      },
      Oily: {
        home: {
          remedy: 'Use aloe vera gel directly on scalp.',
          detail:
            'Apply twice weekly. Aloe vera balances oil while hydrating the scalp.',
        },
        ayurveda: {
          remedy: 'Use neem and tulsi oil blend.',
          detail:
            'Massage and leave for 30 minutes before wash. Reduces scalp oil and dryness.',
        },
        cosmetics: {
          remedy: 'Use L’Oréal Hydra Fresh Shampoo for oily scalp.',
          detail:
            'Use alternate days. Controls oil without drying out the scalp.',
        },
      },
      Normal: {
        home: {
          remedy: 'Apply honey and yogurt mixture.',
          detail:
            'Use weekly for 30 minutes. Honey locks moisture, yogurt nourishes scalp.',
        },
        ayurveda: {
          remedy: 'Use almond oil massage.',
          detail:
            'Massage and leave overnight. Almond oil balances hydration and nourishes hair follicles.',
        },
        cosmetics: {
          remedy: 'Use Dove Nutritive Solutions Shampoo.',
          detail:
            'Use 3 times per week. Keeps scalp balanced and healthy.',
        },
      },
    },

    'Oily hair': {
      Dry: {
        home: {
          remedy: 'Use apple cider vinegar rinse diluted with water.',
          detail:
            'Rinse once a week. Helps remove excess oil and restore scalp pH balance.',
        },
        ayurveda: {
          remedy: 'Use neem and amla oil blend.',
          detail:
            'Massage before wash. Reduces excess oil and prevents buildup.',
        },
        cosmetics: {
          remedy: 'Use Biotique Bio Neem Shampoo for oily hair.',
          detail:
            'Use 2-3 times a week. Controls oil and refreshes scalp.',
        },
      },
      Oily: {
        home: {
          remedy: 'Use lemon juice and water rinse.',
          detail:
            'Use weekly. Lemon reduces oiliness and cleanses scalp thoroughly.',
        },
        ayurveda: {
          remedy: 'Use shikakai powder paste as shampoo.',
          detail:
            'Use twice weekly. Shikakai cleanses scalp gently and reduces oil.',
        },
        cosmetics: {
          remedy: 'Use L’Oréal Extraordinary Clay Shampoo.',
          detail:
            'Use alternate days. Absorbs oil and purifies scalp.',
        },
      },
      Normal: {
        home: {
          remedy: 'Use diluted lemon juice rinse.',
          detail:
            'Apply once a week. Cleanses scalp without drying hair.',
        },
        ayurveda: {
          remedy: 'Use neem and bhringraj oil blend.',
          detail:
            'Massage and leave overnight. Controls oil and promotes hair health.',
        },
        cosmetics: {
          remedy: 'Use Herbal Essences Bio:Renew Shampoo.',
          detail:
            'Use 2-3 times a week. Balances oil and nourishes hair.',
        },
      },
    },

    'Hair breakage': {
      Dry: {
        home: {
          remedy: 'Apply egg white and olive oil mask.',
          detail:
            'Apply weekly for 30 minutes. Protein from egg strengthens hair; olive oil adds moisture.',
        },
        ayurveda: {
          remedy: 'Use amla and bhringraj oil.',
          detail:
            'Massage twice a week. Nourishes hair shafts and reduces breakage.',
        },
        cosmetics: {
          remedy: 'Use L’Oréal Total Repair 5 Shampoo for dry hair.',
          detail:
            'Use every alternate day. Repairs damaged hair and prevents breakage.',
        },
      },
      Oily: {
        home: {
          remedy: 'Use yogurt and honey mask.',
          detail:
            'Apply weekly for 20 minutes. Strengthens hair while controlling oil.',
        },
        ayurveda: {
          remedy: 'Use fenugreek seed oil massage.',
          detail:
            'Massage twice a week. Fenugreek proteins repair damaged hair.',
        },
        cosmetics: {
          remedy: 'Use Dove Damage Therapy Shampoo.',
          detail:
            'Use 2-3 times a week. Repairs breakage and nourishes scalp.',
        },
      },
      Normal: {
        home: {
          remedy: 'Apply egg white and olive oil mask.',
          detail:
            'Apply weekly for 30 minutes. Provides protein and hydration.',
        },
        ayurveda: {
          remedy: 'Use amla and bhringraj oil massage.',
          detail:
            'Massage and leave overnight. Strengthens hair and reduces breakage.',
        },
        cosmetics: {
          remedy: 'Use L’Oréal Total Repair 5 Shampoo.',
          detail:
            'Use alternate days. Repairs damaged hair and strengthens strands.',
        },
      },
    },

    'Hair thinning': {
      Dry: {
        home: {
          remedy: 'Apply fenugreek seed paste with honey.',
          detail:
            'Apply twice a week for 30 minutes. Fenugreek is rich in proteins and helps reduce thinning.',
        },
        ayurveda: {
          remedy: 'Use bhringraj and amla oil blend.',
          detail:
            'Massage regularly. Promotes hair density and scalp health.',
        },
        cosmetics: {
          remedy: 'Use Nizoral Anti-Thinning Shampoo.',
          detail:
            'Use twice weekly. Contains ketoconazole that improves hair density.',
        },
      },
      Oily: {
        home: {
          remedy: 'Apply aloe vera and lemon juice mix.',
          detail:
            'Apply weekly. Balances oil and stimulates hair growth.',
        },
        ayurveda: {
          remedy: 'Use neem and bhringraj oil regularly.',
          detail:
            'Massage before wash. Controls oil and reduces thinning.',
        },
        cosmetics: {
          remedy: 'Use Himalaya Anti-Hair Fall Shampoo.',
          detail:
            'Use alternate days. Strengthens hair roots and reduces thinning.',
        },
      },
      Normal: {
        home: {
          remedy: 'Apply fenugreek seed paste with honey.',
          detail:
            'Use twice weekly. Strengthens follicles and reduces thinning.',
        },
        ayurveda: {
          remedy: 'Use bhringraj and amla oil massage.',
          detail:
            'Massage regularly. Enhances hair volume and scalp nutrition.',
        },
        cosmetics: {
          remedy: 'Use Nizoral Anti-Thinning Shampoo.',
          detail:
            'Use twice a week. Improves hair density and reduces shedding.',
        },
      },
    },

    'Split ends': {
      Dry: {
        home: {
          remedy: 'Apply avocado and honey hair mask.',
          detail:
            'Apply weekly for 30 minutes. Deeply moisturizes and repairs split ends.',
        },
        ayurveda: {
          remedy: 'Use amla oil massage.',
          detail:
            'Massage and leave overnight. Nourishes hair shaft and prevents splits.',
        },
        cosmetics: {
          remedy: 'Use L’Oréal Smooth Intense Shampoo.',
          detail:
            'Use alternate days. Smooths hair and reduces split ends appearance.',
        },
      },
      Oily: {
        home: {
          remedy: 'Apply aloe vera and coconut oil mixture.',
          detail:
            'Apply weekly. Hydrates hair and seals split ends.',
        },
        ayurveda: {
          remedy: 'Use bhringraj oil regularly.',
          detail:
            'Massage and leave overnight. Repairs damaged ends and strengthens hair.',
        },
        cosmetics: {
          remedy: 'Use Dove Nutritive Solutions Shampoo.',
          detail:
            'Use 3 times a week. Smooths hair and protects against damage.',
        },
      },
      Normal: {
        home: {
          remedy: 'Apply avocado and honey mask.',
          detail:
            'Apply weekly. Moisturizes and repairs hair ends.',
        },
        ayurveda: {
          remedy: 'Use amla oil massage.',
          detail:
            'Massage regularly. Nourishes and strengthens ends.',
        },
        cosmetics: {
          remedy: 'Use L’Oréal Smooth Intense Shampoo.',
          detail:
            'Use alternate days. Controls frizz and reduces splits.',
        },
      },
    },

    'Frizzy hair': {
      Dry: {
        home: {
          remedy: 'Apply banana and honey mask.',
          detail:
            'Apply weekly for 30 minutes. Banana moisturizes and honey adds shine.',
        },
        ayurveda: {
          remedy: 'Use coconut oil massage.',
          detail:
            'Massage and leave overnight. Controls dryness and frizz.',
        },
        cosmetics: {
          remedy: 'Use Garnier Fructis Sleek & Shine Shampoo.',
          detail:
            'Use every alternate day. Controls frizz and smooths hair.',
        },
      },
      Oily: {
        home: {
          remedy: 'Use aloe vera gel and lemon juice mix.',
          detail:
            'Apply weekly. Controls oil and frizz simultaneously.',
        },
        ayurveda: {
          remedy: 'Use amla oil massage.',
          detail:
            'Massage and leave overnight. Nourishes scalp and controls frizz.',
        },
        cosmetics: {
          remedy: 'Use L’Oréal Extraordinary Clay Shampoo.',
          detail:
            'Use 2-3 times a week. Controls frizz and balances oiliness.',
        },
      },
      Normal: {
        home: {
          remedy: 'Apply banana and honey mask.',
          detail:
            'Use weekly. Moisturizes and smooths hair.',
        },
        ayurveda: {
          remedy: 'Use coconut oil massage.',
          detail:
            'Massage regularly. Controls frizz and dryness.',
        },
        cosmetics: {
          remedy: 'Use Garnier Fructis Sleek & Shine Shampoo.',
          detail:
            'Use alternate days. Reduces frizz and adds shine.',
        },
      },
    },

    'Itchy scalp': {
      Dry: {
        home: {
          remedy: 'Apply aloe vera gel mixed with honey.',
          detail:
            'Apply twice a week. Soothes itching and hydrates scalp.',
        },
        ayurveda: {
          remedy: 'Use neem oil massage.',
          detail:
            'Massage and leave 30 mins before wash. Reduces scalp irritation.',
        },
        cosmetics: {
          remedy: 'Use Neutrogena T/Gel Shampoo.',
          detail:
            'Use twice a week. Relieves itching and dryness.',
        },
      },
      Oily: {
        home: {
          remedy: 'Use lemon juice diluted with water.',
          detail:
            'Apply weekly. Reduces itch caused by oiliness.',
        },
        ayurveda: {
          remedy: 'Use neem and tulsi oil blend.',
          detail:
            'Massage regularly. Controls fungal infections causing itch.',
        },
        cosmetics: {
          remedy: 'Use Head & Shoulders Anti-Dandruff Shampoo.',
          detail:
            'Use 2-3 times a week. Reduces itch and dandruff.',
        },
      },
      Normal: {
        home: {
          remedy: 'Apply aloe vera gel.',
          detail:
            'Apply weekly. Soothes scalp and reduces itch.',
        },
        ayurveda: {
          remedy: 'Use neem oil massage.',
          detail:
            'Massage and leave for 30 minutes. Prevents irritation.',
        },
        cosmetics: {
          remedy: 'Use Neutrogena T/Gel Shampoo.',
          detail:
            'Use twice a week. Relieves itching and maintains scalp health.',
        },
      },
    },

    'Grey hair': {
      Dry: {
        home: {
          remedy: 'Apply amla powder paste weekly.',
          detail:
            'Leaves hair darker and nourished with Vitamin C.',
        },
        ayurveda: {
          remedy: 'Use bhringraj oil massage.',
          detail:
            'Regular use darkens hair and improves texture.',
        },
        cosmetics: {
          remedy: 'Use L’Oréal Cover 5 Hair Color Shampoo.',
          detail:
            'Use every alternate day. Gradually darkens grey hair.',
        },
      },
      Oily: {
        home: {
          remedy: 'Use black tea rinse weekly.',
          detail:
            'Enhances hair color and reduces greying.',
        },
        ayurveda: {
          remedy: 'Use amla and bhringraj oil blend.',
          detail:
            'Massage regularly to slow down greying.',
        },
        cosmetics: {
          remedy: 'Use Garnier Hair Color Shampoo.',
          detail:
            'Use 2-3 times a week. Provides natural color and shine.',
        },
      },
      Normal: {
        home: {
          remedy: 'Apply amla powder paste weekly.',
          detail:
            'Nourishes scalp and gradually darkens grey strands.',
        },
        ayurveda: {
          remedy: 'Use bhringraj oil massage regularly.',
          detail:
            'Improves hair pigmentation and texture.',
        },
        cosmetics: {
          remedy: 'Use L’Oréal Cover 5 Hair Color Shampoo.',
          detail:
            'Use alternate days for gradual color restoration.',
        },
      },
    },
  };
  const handleSearch = (text) => {
    setQuery(text);
    if (text.length === 0) {
      setFilteredProblems([]);
      return;
    }
    const filtered = hairProblems.filter((item) =>
      item.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredProblems(filtered);
  };
  const openSolutionModal = (problem) => {
    setSelectedProblem(problem);
    setSelectedSolution(null); // reset selection on new problem
    setModalVisible(true);
  };
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search hair problem..."
        value={query}
        onChangeText={handleSearch}
      />
      <FlatList
        data={filteredProblems.length > 0 ? filteredProblems : hairProblems}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.problemItem}
            onPress={() => openSolutionModal(item)}
          >
            <Text style={styles.problemText}>{item}</Text>
          </TouchableOpacity>
        )}
      />
      <Modal
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <ScrollView style={styles.modalContainer}>
          <Text style={styles.modalTitle}>{selectedProblem}</Text>
          <Text style={styles.subtitle}>Hair Type: {userHairType}</Text>

          <Text style={styles.optionTitle}>Choose solution type:</Text>
          {['home', 'ayurveda', 'cosmetics'].map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.optionButton,
                selectedSolution === type && styles.optionButtonSelected,
              ]}
              onPress={() => setSelectedSolution(type)}
            >
              <Text style={styles.optionButtonText}>
                {type.charAt(0).toUpperCase() + type.slice(1)} Remedy
              </Text>
            </TouchableOpacity>
          ))}
          {selectedSolution && (
            <View style={styles.solutionContainer}>
              <Text style={styles.remedyText}>
                Remedy: {solutions[selectedProblem][userHairType][selectedSolution].remedy}
              </Text>
              <Text style={styles.detailText}>
                Details: {solutions[selectedProblem][userHairType][selectedSolution].detail}
              </Text>
            </View>
          )}
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setModalVisible(false)}
          >
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>
        </ScrollView>
      </Modal>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fff' },
  input: {
    height: 45,
    borderColor: '#777',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  problemItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  problemText: { fontSize: 18, color: '#333' },
  modalContainer: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  modalTitle: { fontSize: 26, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 16, marginBottom: 20, color: '#555' },
  optionTitle: { fontSize: 18, marginBottom: 12 },
  optionButton: {
    paddingVertical: 12,
    backgroundColor: '#e0e0e0',
    marginBottom: 10,
    borderRadius: 6,
  },
  optionButtonSelected: {
    backgroundColor: '#4a90e2',
  },
  optionButtonText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  solutionContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    marginTop: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  remedyText: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  detailText: { fontSize: 14, color: '#444' },
  closeButton: {
    marginTop: 25,
    backgroundColor: '#d9534f',
    paddingVertical: 14,
    borderRadius: 8,
  },
  closeButtonText: { color: '#fff', fontSize: 18, textAlign: 'center' },
});