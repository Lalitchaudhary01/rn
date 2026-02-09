import { View, Text } from 'react-native'
import React from 'react'
import { ProfileHeaderProps } from '../../types'

const ProfileHeader: React.FC<ProfileHeaderProps> = ({name, avatar, }) => {
    
  return (
    <View>
      <Text>ProfileHeader</Text>
    </View>
  )
}

export default ProfileHeader