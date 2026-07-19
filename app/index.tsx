import FolderNavItem from "@/components/folder/folder-nav-item";
import { Text, TextInput, View } from "react-native";

import Feather from "@expo/vector-icons/Feather";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";

export default function RootScreen() {
    const sampelsFolders = [
        {
            id: 1,
            name: "Folder 1",
        },
        {
            id: 2,
            name: "Folder 2",
        },
    ];

    return (
        <View className="flex-1 justify-between">
            <View>
                <View className="flex-row items-center justify-between">
                    <Text className="text-2xl font-medium mb-2"> Folders </Text>
                    <Text>New Folder</Text>
                </View>
                <View className="flex-col gap-2">
                    {sampelsFolders.map((folder) => (
                        <FolderNavItem key={folder.id} name={folder.name} />
                    ))}
                </View>
            </View>

            <View className="flex-row items-center gap-2">
                <View className="flex-1 flex-row items-center gap-2 p-2 border border-neutral-300 rounded-full">
                    <Feather name="search" size={24} color="black" />
                    <TextInput placeholder="Search" />
                </View>
                <FontAwesome5
                    className="p-2 border border-neutral-300 rounded-full"
                    name="pen"
                    size={24}
                    color="black"
                />
            </View>
        </View>
    );
}
