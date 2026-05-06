import * as React from 'react';
import { FAB, Portal } from 'react-native-paper';
import * as colorCode from '../../Utility/Color';

const CommonMultiFAB = ({
  actions = [],
  mainIcon = 'plus',
  closeIcon = 'close',
  visible = true,
  onActionPress,
}) => {
  const [open, setOpen] = React.useState(false);

  if (!visible) return null;

  return (
    <Portal>
      <FAB.Group
      color={colorCode.WHITE}
        fabStyle={{
          backgroundColor: colorCode.SKYBLUE, // main FAB color
          borderRadius: 16,
          
        }}
        style={{
          bottom: 70,   // useful if bottom tab exists
          right: 16,
        }}
        open={open}
        icon={open ? closeIcon : mainIcon}
        actions={actions.map(action => ({
          ...action,
          onPress: () => {
            setOpen(false);
            action.onPress && action.onPress();
            onActionPress && onActionPress(action.key);
          },
        }))}
        onStateChange={({ open }) => setOpen(open)}
        onPress={() => {
          if (open) setOpen(false);
        }}
      />
    </Portal>
  );
};

export default CommonMultiFAB;
