import React from "react";
import { ScrollView, StatusBar, View } from "react-native";
import BottomNav from "../../components/fb/BottomNav";
import Composer from "../../components/fb/Composer";
import FBHeader from "../../components/fb/FBHeader";
import PostCard from "../../components/fb/PostCard";
import Stories from "../../components/fb/Stories";

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <StatusBar barStyle="dark-content" />
      <FBHeader />

      <ScrollView
        contentContainerStyle={{ paddingBottom: 90 }}
        showsVerticalScrollIndicator={false}
      >
        <Composer />

        <Stories />

    
        <PostCard
          user={{
            name: "Faiza Maliat",
            avatar: "https://i.pravatar.cc/150?img=5",
      
            subtitle: "is at Islamic University of Technology (IUT)",
          }}
          time="1h"
          privacy="Public"
          text={`"দুই পাশে রঙের ফোয়ারা, মাঝখানে বিভাজন".\n\nGoruParty X IUT X The Sky.`}
          images={[
            "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?q=80&w=1200&auto=format&fit=crop",
          ]}
          stats={{ likes: 520, comments: 84, shares: 12 }}
          location="IUT"
        />

        <PostCard
          user={{
            name: "Shahria Al Amin",
            avatar: "https://i.pravatar.cc/150?img=12",
            subtitle: "",
          }}
          time="3h"
          privacy="Friends"
          text="Tur with the team!"
          images={[
            "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1519682577862-22b62b24e493?q=80&w=1200&auto=format&fit=crop",
          ]}
          stats={{ likes: 233, comments: 41, shares: 5 }}
        />

   
        <PostCard
          user={{
            name: "Sarah Hossain",
            avatar: "https://i.pravatar.cc/150?img=47",
            subtitle: "uploaded a video",
          }}
          time="5h"
          privacy="Public"
          text="Sunset vibes 🌅 #nature"
          images={[
            "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
          ]}
          stats={{ likes: 812, comments: 102, shares: 45 }}
        />

       
        <PostCard
          user={{
            name: "Mohsin Rahman",
            avatar: "https://i.pravatar.cc/150?img=18",
            subtitle: "is at Bali, Indonesia",
          }}
          time="8h"
          privacy="Friends"
          text="Best vacation ever! 🏝️"
          images={[
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=1200&auto=format&fit=crop",
          ]}
          stats={{ likes: 1420, comments: 205, shares: 88 }}
          location="Bali"
        />

        <PostCard
          user={{
            name: "Nafis Akram  ",
            avatar: "https://i.pravatar.cc/150?img=33",
            subtitle: "",
          }}
          time="10h"
          privacy="Public"
          text="Grateful for everything I have ❤️ #blessed"
          stats={{ likes: 312, comments: 56, shares: 12 }}
        />

      
        <PostCard
          user={{
            name: "Nafisa Binte",
            avatar: "https://i.pravatar.cc/150?img=44",
            subtitle: "is feeling happy",
          }}
          time="12h"
          privacy="Friends"
          text="Had an amazing jam session today 🎶"
          images={[
            "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
          ]}
          stats={{ likes: 654, comments: 73, shares: 20 }}
        />
      </ScrollView>

      <BottomNav />
    </View>
  );
}
