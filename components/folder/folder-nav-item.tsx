import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Link } from "expo-router";

import { Text, View } from "react-native";

interface FolderNavItemProps {
    name: string;
}

export default function FolderNavItem({ name }: FolderNavItemProps) {
    return (
        <View>
            <Link href={`./folders/${name}`} className="flex-row items-center gap-2">
                <FontAwesome name="folder" size={24} color="black" />
                <Text> This is a folder with the name of {name} </Text>
            </Link>
        </View>
    );
}
