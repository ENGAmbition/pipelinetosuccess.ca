"use client";

import {
  Card,
  CardBody,
  CardHeader,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownSection,
  DropdownItem,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Spinner,
  Button,
} from "@nextui-org/react";
import { FC, JSX } from "react";
import { FaChevronDown } from "react-icons/fa";
import { AnnouncementCardProps } from "./AnnouncementCard.types";
import { trpc } from "@/lib/trpc/client";
import { hasAdminPermissions } from "@/lib/utils/permissions";
import { PipelineButton } from "../PipelineButton";

/**
 * AnnouncementCard Component
 *
 * @param {AnnouncementCardProps} props - Component props
 * @returns JSX.Element
 *
 * @example
 * <AnnouncementCard announcement={announcement} user={user} />
 */
const AnnouncementCard: FC<AnnouncementCardProps> = (props): JSX.Element => {
  const { announcement, user } = props;

  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const { mutateAsync: deleteAnnouncement, status } =
    trpc.deleteAnnouncement.useMutation();

  return (
    <>
      <Card
        className="w-full border border-brand-neutral-200 p-4"
        shadow="none"
      >
        <CardHeader className="flex flex-col items-start justify-start">
          <div className="flex w-full items-center justify-between">
            <h3 className="text-2xl">{announcement.title}</h3>

            {user && hasAdminPermissions(user.permissions) ? (
              <Dropdown>
                <DropdownTrigger>
                  <Button className="bg-transparent" size="sm">
                    <FaChevronDown />
                  </Button>
                </DropdownTrigger>

                <DropdownMenu aria-label="Announcement Dropdown">
                  <DropdownSection>
                    <DropdownItem
                      href={`/dashboard/announcements/edit?id=${announcement.id}`}
                    >
                      Edit
                    </DropdownItem>

                    <DropdownItem
                      className="text-danger"
                      color="danger"
                      onPress={onOpen}
                    >
                      Delete
                    </DropdownItem>
                  </DropdownSection>
                </DropdownMenu>
              </Dropdown>
            ) : (
              <></>
            )}
          </div>

          <p className="text-xs text-brand-neutral-400">
            {announcement.author} posted on{" "}
            {new Date(announcement.createdAt).toUTCString()}
          </p>
        </CardHeader>

        <CardBody>
          <p>{announcement.content}</p>
        </CardBody>
      </Card>

      {user && hasAdminPermissions(user.permissions) ? (
        <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
          <ModalContent>
            {(onClose) => (
              <>
                <ModalHeader className="flex flex-col gap-1">
                  Delete Announcement
                </ModalHeader>
                <ModalBody>
                  <p>
                    Are you sure you want to delete the announcement{" "}
                    <strong>{announcement.title}</strong>?
                  </p>
                </ModalBody>
                <ModalFooter>
                  <PipelineButton
                    color="default"
                    variant="light"
                    onPress={onClose}
                    disabled={status === "loading"}
                    className="disabled:opacity-50"
                  >
                    Close
                  </PipelineButton>
                  <PipelineButton
                    color="danger"
                    className="disabled:opacity-50"
                    disabled={status === "loading"}
                    onPress={() => {
                      deleteAnnouncement({
                        auth: user.secret,
                        announcement: {
                          id: announcement.id,
                        },
                      })
                        .then(() => {
                          if (props.onDelete) {
                            props.onDelete();
                          }

                          onClose();
                        })
                        .catch(() => {
                          onClose();
                        });
                    }}
                  >
                    {status === "loading" ? (
                      <Spinner size="sm" color="white" />
                    ) : (
                      "Delete"
                    )}
                  </PipelineButton>
                </ModalFooter>
              </>
            )}
          </ModalContent>
        </Modal>
      ) : (
        <></>
      )}
    </>
  );
};

export default AnnouncementCard;
