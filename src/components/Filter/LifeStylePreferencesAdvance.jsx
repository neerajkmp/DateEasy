import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';
import { TouchableOpacity } from 'react-native-gesture-handler';
import BottomModal from '../BottomModal';

export default function LifeStylePreferencesAdvance({finalFilterdata, setFinalFilterData}) {
    const [preferences, setPreferences] = useState([
        {
            code: "own_pet", query: "Should they own a pet?", answer: "", 
            options: ['😺 Yes, Cat', 
                '🐶 Yes, Dog', 
                '🐰 Yes, Other',
                '🦖 Yes, Exotic Pets',
                '🐾 Yes, Both',
                '🚫 No Pets'
            ]
        },
        {
            code: "religion", query: "Their religion ?", answer: "", 
            options: ['✝️ Christianity',
                '🕉️ Hinduism',
                '🕌 Islam',
                '🌟 Prefer Not To Say',
                '🚫 Atheist',
                '🌏 Other',
            ]
        },
        {
            code: "kids", query: "Should they have or want kids?", answer: "", 
            options: ['👶 I Have Kids',
                '👶 I Want Kids Someday',
                '🚫 I Don’t Want Kids',
                '🤷 Prefer Not To Say',
            ]
        },
        {
            code: "fitness", query: "Their fitness preference ?", answer: "", 
            options: ['💪 Fitness Enthusiast',
                '🏃‍♂️ Regularly Active',
                '🛋️ Lightly Active',
                '🤷 Prefer Not To Say',
            ]
        },
        {
            code: "diet", query: "Their diet preference ?", answer: "", 
            options: ['🥩 Non-Vegetarian',
                '🥗 Vegetarian',
                '🌱 Vegan',
                '🐟 Pescatarian',
                '🥚 Eggetarian',
                '🤷 Prefer Not To Say',
            ]
        },
        {
            code: "smoking", query: "Should they be smoking?", answer: "", 
            options: ['🚬 Yes, Regularly',
                '💨 Occasionally',
                '🚫 No',
                '🤷 Prefer Not To Say',
            ]
        },
        {
            code: "drink", query: "Should they be drinking?", answer: "", 
            options: ['🍺 Yes, Regularly',
                '🍷 Occasionally',
                '🚫 No',
                '🤷 Prefer Not To Say',
            ]
        },
        {
            code: "travel_frequency", query: "Their travelling preference?", answer: "", 
            options: ['✈️ Frequently',
                '🚗 Occasionally',
                '🏡 Rarely',
                '🚫 Never',
                '🤷 Prefer Not To Say',
            ]
        },
        {
            code: "political_views", query: "Their political views must be ?", answer: "", 
            options: ['🗳️ Liberal',
                '🤝 Moderate',
                '🏛️ Conservative',
                '🚫 Apolitical',
                '🤷 Prefer Not To Say',
            ]
        },
        {
            code: "music_taste", query: "Their music genre must be?", answer: "", 
            options: ['🎸 Rock',
                '🎤 Pop',
                '🎹 Classical',
                '🎵 Hip-Hop',
                '🎼 Jazz',
                '🎻 Country',
                '🎧 EDM',
                '🤷 Prefer Not To Say',
            ]
        },
        {
            code: "movie_genre", query: "Their movie genre must be?", answer: "", 
            options: ['🎥 Action',
                '🤣 Comedy',
                '💘 Romance',
                '👻 Horror',
                '🧠 Thriller',
                '🎞️ Drama',
                '🛸 Sci-Fi',
                '🤷 Prefer Not To Say',
            ]
        },
        {
            code: "cuisine", query: "Cuisine they should enjoy ?", answer: "", 
            options: ['🍕 Italian',
                '🍣 Japanese',
                '🌮 Mexican',
                '🥘 Indian',
                '🍔 American',
                '🍜 Chinese',
                '🥗 Mediterranean',
                '🌍 African',
                '🍷 French',
                '🍤 Thai',
                '🥩 BBQ/Grill',
                '🧀 European',
                '🤷 Prefer Not To Say',
            ]
        },
    ]);
    const [expandedPreference, setExpandedPreference] = useState(-1);
    
    useEffect(() => {
        if (finalFilterdata?.specInterests?.length > 0 && preferences.some(pref => pref.answer === "")) {
            const temp = fillPreferencesWithDefaultData();
            setPreferences(temp);
        }
    }, [finalFilterdata, finalFilterdata?.specInterests]);

    const fillPreferencesWithDefaultData = () => {
        const tempArr = finalFilterdata?.specInterests || [];
        const updatedPreferences = preferences.map(pref => {
            const matchedSpec = tempArr.find(spec => spec.code === pref.code);
            return matchedSpec ? { ...pref, answer: matchedSpec.answer } : pref;
        });
        return updatedPreferences;
    };

    const handleExpandPreference = (index) => {
        if(expandedPreference!=index)
            setExpandedPreference(index);
        else
            setExpandedPreference(-1);
    };
    const setModalVisible = (value) => {
        if(!value)
            handleExpandPreference(-1);
    };
    const updateAnswerOfCode = (currCode, currAnswer) => {
        var tempObj = finalFilterdata?.specInterests;
        tempObj.map((tElement)=>{
            if(tElement.code == currCode)
                tElement.answer = currAnswer;
        });
        setFinalFilterData((prevState) => ({
          ...prevState,
          specInterests: tempObj,
        }));
    };
    const setPreferenceAnswer = (value) => {
        var obj = preferences;
        obj[expandedPreference].answer = value;
        var currCode = obj[expandedPreference].code;
        updateAnswerOfCode(currCode, value);
        setPreferences(obj);
    };
    return (
        <View 
            style={{ gap: hp('1.5%') }}
            className="border border-[#CACACA] rounded-2xl p-3">
            {preferences.map((preference, index)=>(
                <View 
                    key={index}
                    className="border border-[#CACACA] rounded-2xl px-4 py-3 flex-col">
                    <TouchableOpacity 
                        onPress={()=>handleExpandPreference(index)}
                        className="flex-row justify-between items-center">
                        <Text
                            className="w-[60%] flex-wrap"
                            style={{fontSize: rf(1.7), color: '#000'}}
                            >{preference.query}</Text>
                        <View className="w-[40%] flex-row items-center">
                            <Text
                            className="w-[80%] flex-wrap text-right text-gray-500"
                                style={{fontSize: rf(1.7)}}
                                >{preference.answer||"Not Set"}
                            </Text>
                            <Icon name="chevron-right" color="black" size={hp('3%')} />
                        </View>
                    </TouchableOpacity>
                    {expandedPreference === index && (
                        <BottomModal
                            finalData={preference.answer}
                            setFinalData={setPreferenceAnswer}
                            sliderContent={preference.options}
                            setStatus={() => setModalVisible(false)}
                            choice='single'
                        />
                    )}
                    {/* {expandedPreference === index && (
                    <View className="flex flex-row flex-wrap mt-2">
                        {preference.options?.map((option, optionIndex) => (
                        <View key={optionIndex}>
                            <InterestCapsule
                            index={optionIndex}
                            interest={option}
                            setSelectedInterest={setSelectedOption}
                            selectedInterest={selectedOption}
                            />
                        </View>
                        ))}
                    </View>
                    )} */}
                </View>
            ))
            }
        </View>
    );
}