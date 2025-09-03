import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { RFPercentage as rf } from 'react-native-responsive-fontsize';

interface DropdownMenuProps {
  items: string[];
  placeholder?: string;
  onSelect: (item: string) => void;
  setSelectedProfession: (profession: string) => void;
}

const DropdownMenu: React.FC<DropdownMenuProps> = ({
  items,
  placeholder = "Select your profession",
  onSelect,
  setSelectedProfession
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const handleSelect = (item: string) => {
    setSelectedItem(item);
    setSelectedProfession(item);
    setIsOpen(false);
    onSelect(item);
  };

  return (
    <View className="w-full mb-4">
      {/* Dropdown Button */}
      <TouchableOpacity
        className="bg-white p-3 rounded-[20px] border-[2px] border-blueText flex flex-row justify-between items-center"
        onPress={() => setIsOpen(!isOpen)}>
        <Text 
          style={{fontSize: rf(2.2)}}
          className="text-gray-700">
          {selectedItem ? selectedItem : placeholder}
        </Text>
        <Text 
          style={{fontSize: rf(2.2)}}
          className="text-gray-700">▼</Text>
      </TouchableOpacity>

      {/* Dropdown Items */}
      {isOpen && (
        <View className="bg-white mt-2 border border-gray-300 rounded-lg">
          <FlatList
            className="h-[20vh]"
            data={items}
            keyExtractor={(item, index) => index.toString()}
            scrollEnabled={true}
            renderItem={({ item }) => (
              <TouchableOpacity
                className="p-3 hover:bg-gray-100"
                onPress={() => handleSelect(item)}>
                <Text 
                  style={{fontSize: rf(2.2)}}
                  className="text-gray-700">{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </View>
  );
};

export default DropdownMenu;
